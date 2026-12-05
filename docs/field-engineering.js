'use strict';
const FieldEngineering=(()=>{
 const types={
  clearing:['Clear terrain','Record the original terrain and what was cleared.'],
  elevation:['Modify elevation','Record the old and new terrain levels.'],
  earthworks:['Earthworks, berms or ditch','Use the agreed terrain rules for the earthwork and its elevation.'],
  road:['Road, paving or hardstand','Record the new surface and any connected road hexes.'],
  wall:['Wall or passive obstacle','Record the hexside or facing and any breaches.'],
  infantry:['Infantry fighting position','Use the agreed Classic BattleTech cover rules.'],
  vehicle:['Vehicle fighting position','Use the agreed Classic BattleTech cover rules.'],
  mech:['BattleMech fighting position','Use the agreed Classic BattleTech cover rules.'],
  tower:['Observation tower','Record elevation and agreed building or collapse rules.'],
  platform:['Prepared emplacement or turret platform','Record the foundation. Any powered weapon is a separate asset.'],
  bridge:['Bridge','Record the crossing, supported terrain and agreed bridge rules.']
 };
 const statuses=['Under construction','Complete','Damaged','Breached','Destroyed','Cleared','Expended'];
 const mines=['strike-light-minefield','strike-medium-minefield','strike-heavy-minefield'];
 const text=(value,max=160)=>typeof value==='string'?value.trim().slice(0,max):'';
 const uint=(value,max=100000)=>Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=max?Number(value):null;
 const hexes=value=>[...new Set(String(value||'').split(/[\s,]+/).filter(part=>/^(?!00)\d{2}(?!00)\d{2}$/.test(part)))].slice(0,30);
 const mine=id=>mines.includes(id)?BattlefieldSupport.engineeringMinefield(id):null;
 const definition=id=>mine(id)?.name||types[id]?.[0]||'';
 const active=row=>!['Destroyed','Cleared','Expended'].includes(row.status);
 function restore(raw){
  if(!Array.isArray(raw))return [];
  const ids=new Set();
  return raw.slice(0,300).flatMap(row=>{
   if(!row||!row.id||typeof row.id!=='string'||ids.has(row.id)||!definition(row.type))return [];
   const footprint=hexes(Array.isArray(row.hexes)?row.hexes.join(' '):'');
   if(!footprint.length||(mine(row.type)&&footprint.length!==1))return [];
   ids.add(row.id);
   const card=mine(row.type);
   return [{id:row.id,type:row.type,hexes:footprint,orientation:uint(row.orientation,6)||1,
    elevation:Number.isInteger(row.elevation)&&Math.abs(row.elevation)<=99?row.elevation:0,
    status:statuses.includes(row.status)?row.status:'Under construction',damage:text(row.damage,500),terrain:text(row.terrain,500),
    funded:row.funded==='Employer'?'Employer':'Standard BSP',cost:card?card.costs[0]:uint(row.cost)||0,
    phase:text(row.phase),remaining:card?Math.min(card.uses,uint(row.remaining)??card.uses):null}];
  });
 }
 function act(action,site,data,phase,spend,record){
  const get=name=>String(data.get(name)??'').trim();
  if(action==='fe-create'){
   const type=get('type'),card=mine(type);
   if(!definition(type)||site.engineering.length>=300)return 'Choose an approved engineering project.';
   const raw=get('hexes').split(/[\s,]+/).filter(Boolean);
   const footprint=hexes(raw.join(' '));
   const orientation=uint(get('orientation'),6),elevation=Number(get('elevation'));
   if(raw.length!==footprint.length||!footprint.length||(card&&footprint.length!==1)||!orientation||
    !Number.isInteger(elevation)||Math.abs(elevation)>99)return 'Enter valid four-digit map hexes, facing 1–6 and elevation.';
   if(!data.has('approved'))return 'Confirm the GM approved these hexes and the work preserves essential operations.';
   if(site.engaged===phase)return 'End the engagement before placing new engineering works.';
   if(card&&site.engineering.some(row=>mine(row.type)&&active(row)&&row.hexes.includes(footprint[0])))return 'That hex already has an active minefield.';
   const funded=get('funded')==='Employer'?'Employer':'Standard BSP';
   const cost=card?card.costs[0]:uint(get('cost'));
   if(cost===null||(!card&&funded==='Standard BSP'&&cost===0))return 'Enter the GM-approved BSP cost for the project.';
   if(funded==='Standard BSP'&&!spend(cost))return 'Insufficient engineering BSP for this phase.';
   site.engineering.push({id:crypto.randomUUID(),type,hexes:footprint,orientation,elevation,
    status:data.has('complete')?'Complete':'Under construction',damage:'',terrain:text(get('terrain'),500),funded,cost,phase,
    remaining:card?card.uses:null});
   record((funded==='Employer'?'Employer funded ':'Funded ')+definition(type)+' at '+footprint.join(', '),funded==='Employer'?0:cost);
   return '';
  }
  const row=site.engineering.find(item=>item.id===get('asset'));
  if(!row)return 'Choose an engineering record.';
  const card=mine(row.type),operation=get('operation');
  if(operation==='use'){
   if(!card||!['Complete','Damaged'].includes(row.status)||row.remaining<=0)return 'No minefield groupings are available.';
   row.remaining--;
   if(!row.remaining)row.status='Expended';
   record(definition(row.type)+' at '+row.hexes[0]+' expended one grouping ('+row.remaining+' left)');
   return '';
  }
  if(operation==='repair'){
   const cost=uint(get('cost'));
   const employer=get('funded')==='Employer';
   if(card||!['Damaged','Breached','Destroyed'].includes(row.status)||(!employer&&(!cost||!spend(cost))))return 'Enter the approved repair cost for a damaged passive project.';
   row.status='Under construction';
   record('Repairs funded for '+definition(row.type)+' at '+row.hexes.join(', '),employer?0:cost);
   return '';
  }
  if(operation==='complete'&&row.status==='Under construction')row.status='Complete';
  else if(operation==='damage'&&active(row))row.status='Damaged';
  else if(operation==='breach'&&!card&&active(row))row.status='Breached';
  else if(operation==='destroy'&&active(row)){row.status='Destroyed';if(card)row.remaining=0;}
  else if(operation==='clear'&&active(row)){row.status='Cleared';if(card)row.remaining=0;}
  else if(operation!=='save')return 'That change is unavailable for this project.';
  row.damage=text(get('damage'),500);
  record(definition(row.type)+' at '+row.hexes.join(', ')+' · '+row.status);
  return '';
 }
 function diagram(site){
  const blocks=new Map();
  for(const row of site.engineering)for(const hex of row.hexes){
   const x=Number(hex.slice(0,2)),y=Number(hex.slice(2));
   const left=Math.floor((x-1)/10)*10+1,top=Math.floor((y-1)/10)*10+1;
   const key=left+','+top;
   if(!blocks.has(key))blocks.set(key,new Map());
   const cells=blocks.get(key);
   cells.set(hex,[...(cells.get(hex)||[]),definition(row.type)+' · '+row.status]);
  }
  return [...blocks].map(([key,cells])=>{
   const [left,top]=key.split(',').map(Number);
   let grid='';
   for(let y=top;y<=Math.min(99,top+9);y++)for(let x=left;x<=Math.min(99,left+9);x++){
    const hex=String(x).padStart(2,'0')+String(y).padStart(2,'0');
    const projects=cells.get(hex);
    grid+='<div'+(projects?' class="fe-occupied"':'')+(x%2===0?' data-even':'')+' title="'+esc(projects?.join(' / ')||hex)+'">'+hex+
     (projects?'<strong aria-label="'+esc(projects.join(' / '))+'">'+projects.length+'</strong>':'')+'</div>';
   }
   return '<details><summary>Hexes '+left+'–'+Math.min(99,left+9)+' across, '+top+'–'+Math.min(99,top+9)+' down</summary>'+
    '<div class="fe-map" style="--fe-columns:'+Math.min(10,100-left)+'">'+grid+'</div></details>';
  }).join('');
 }
 function render(site,{current,engaged,expanded,form,field,option,submit}){
  const dropdown=(name,label,options)=>'<label>'+esc(label)+'<select name="'+name+'">'+options.map(([value,label])=>option(value,label)).join('')+'</select></label>';
  const funded=dropdown('funded','Funding',[['Standard BSP','Standard BSP'],['Employer','Employer-funded work']]);
  const rows=site.engineering.map(row=>{
   const card=mine(row.type);
   const ops=[['save','Save notes'],...(row.status==='Under construction'?[['complete','Complete funded work']]:[]),
    ...(active(row)?[['damage','Mark damaged'],['clear','Mark cleared'],['destroy','Mark destroyed']]:[]),
    ...(!card&&active(row)?[['breach','Mark breached']]:[]),...(!card&&['Destroyed','Breached','Damaged'].includes(row.status)?[['repair','Fund repair or replacement']]:[]),
    ...(card&&row.remaining>0&&['Complete','Damaged'].includes(row.status)?[['use','Spend one successful activation']]:[])];
   return '<details class="row"><summary>'+esc(definition(row.type)+' · '+row.hexes.join(', ')+' · '+row.status)+'</summary><p>'+
    esc('Facing '+row.orientation+' · Elevation '+row.elevation+' · '+row.funded+' · '+row.cost+' BSP')+'</p>'+
    (card?'<p>'+esc('TN '+card.tn+' · Damage '+card.dv+' · '+row.remaining+' / '+card.uses+' groupings left')+'</p>':'')+
    (row.terrain?'<p>'+esc(row.terrain)+'</p>':'')+(row.damage?'<p>'+esc(row.damage)+'</p>':'')+
    (current?form('fe-edit',site,'<input type="hidden" name="asset" value="'+esc(row.id)+'">'+dropdown('operation','Action',ops)+
     field('damage','Damage, breaches or clearance notes',row.damage)+field('cost','Approved repair BSP','','number')+funded+submit('Record engineering state')):'')+'</details>';
  }).join('');
  const purchase=current&&!engaged?form('fe-create',site,
   dropdown('type','Project',Object.entries(types).map(([id,[name]])=>[id,name]).concat(mines.map(id=>[id,mine(id).name+' · '+mine(id).costs[0]+' BSP'])))+
   field('hexes','Map hexes (e.g. 0812, 0813)')+
   dropdown('orientation','Facing',Array.from({length:6},(_,i)=>[String(i+1),String(i+1)]))+
   '<label>Elevation<input name="elevation" type="number" min="-99" max="99" step="1" value="0" required></label>'+
   '<label>Terrain change or Classic rules<textarea name="terrain" maxlength="500"></textarea></label>'+
   field('cost','Approved project BSP (minefields use printed cost)','','number')+funded+
   '<label class="inline-check"><input type="checkbox" name="approved" required> GM approved the hexes and essential operations remain clear</label>'+
   '<label class="inline-check"><input type="checkbox" name="complete"> Already complete and ready to use</label>'+submit('Fund and place project')):'';
  return '<details class="sheet"'+(expanded?' open':'')+'><summary>Field Engineering and minefields ('+site.engineering.length+')</summary><p>Map · '+
   esc(site.map||site.name)+' · Passive works use no ISC. Use the agreed Classic BattleTech rules for their terrain effects.</p>'+
   diagram(site)+purchase+(rows||'<p>No engineering works recorded.</p>')+'</details>';
 }
 const briefing=site=>site.engineering.map(row=>definition(row.type)+' · Hex '+row.hexes.join(', ')+' · Facing '+row.orientation+
  ' · Elevation '+row.elevation+' · '+row.status+(mine(row.type)?' · '+row.remaining+' groupings left':'')+
  (row.terrain?' · '+row.terrain:'')+(row.damage?' · '+row.damage:'')).join('\n');
 return {restore,act,render,briefing};
})();
