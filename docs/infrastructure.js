'use strict';
const Infrastructure=(()=>{
 const facilities=[
  ['auxiliary','Auxiliary Support Station',5,7,5,20],['standard','Standard Support Station',10,8,5,50],
  ['heavy','Heavy Support Station',18,11,10,100],['hardened','Hardened Support Station',25,12,15,100],
  ['industrial','Industrial Support Complex',32,12,12,200]
 ].map(([id,name,cost,dc,th,isc])=>({id:'infrastructure-'+id,name,costs:[cost],kind:'Support Infrastructure',artGroup:isc>=100?'industrial':'support',mp:0,tmm:0,dc,th,isc,
  introductionYear:2500,homebrew:true,infrastructureOnly:true,specials:'Immobile, Objective, ISC'+isc}));
 const permanentCard={id:'infrastructure-permanent',name:'Permanent Underground Support',kind:'Support Infrastructure',mp:0,tmm:0,
  homebrew:true,printOnly:true,infrastructureOnly:true,introductionYear:2500,artGroup:'shelter',specials:'ISC(X), Protected',
  notes:'Scenario-defined baseline infrastructure. Protected from ordinary damage and available only through the scenario.'};
 const profiles={
  'Temporary camp':[0,15,4],'Remote settlement':[5,15,5],'Mining outpost':[10,25,6],
  'Industrial facility':[20,50,8],'Small military station':[30,60,9],
  'Forward operating base':[40,80,10],'Established military base':[60,120,12],'Strategic fortress':[60,120,16]
 };
 const logistics={'Poorly supplied':1.5,Standard:2,'Well-supported':2.5,'Major logistical installation':3};
 const statuses=['Operational','Under construction','Damaged','Unsupported','Nonfunctional','Under repair','Destroyed','Removed'];
 let lastEngineeringSite='';
 const acquisition=['Organic garrison','Standard BSP','Employer reinforcement','Captured infrastructure','Scenario event'];
 const live=asset=>['Operational','Damaged'].includes(asset.status);
 const text=(x,n=120)=>typeof x==='string'?x.slice(0,n):'';
 const number=(x,max=100000)=>Math.max(0,Math.min(max,Math.trunc(Number(x)||0)));
 const phaseKey=(entry,month)=>entry.signedAt+'/'+month;
 const isFixed=card=>Boolean(card.isc||card.kind==='Emplacement'||card.interception||card.infrastructureObjective);
 const directByDefault=card=>Boolean(!/^Primitive/i.test(card.name)&&(card.interception||/Turret|AA .*Emplacement|Radar|ECM/.test(card.name)));
 const assetCard=id=>BattlefieldSupport.infrastructureCard(id);
 function restore(raw){
  if(!Array.isArray(raw))return [];
  const seen=new Set();
  return raw.slice(0,300).flatMap(site=>{
   if(!site||typeof site.id!=='string'||!site.id||seen.has(site.id))return [];
   seen.add(site.id);
   const ids=new Set(),slots=new Set();
   const sites=Array.isArray(site.sites)?[...new Set(site.sites.map(value=>text(value)).filter(Boolean))].slice(0,100):[];
   const assets=(Array.isArray(site.assets)?site.assets:[]).slice(0,300).flatMap(row=>{
    const card=assetCard(row?.card);
    if(!card||typeof row.id!=='string'||!row.id||ids.has(row.id))return [];
    ids.add(row.id);
    const status=statuses.includes(row.status)?row.status:'Unsupported';
    const slot=sites.includes(row.site)&&!slots.has(row.site)?row.site:'';
    if(slot&&!['Destroyed','Removed'].includes(status))slots.add(slot);
    return [{id:row.id,card:card.id,cost:card.costs[row.grade]??card.costs[0],originalCost:number(row.originalCost),grade:row.grade===1&&card.costs[1]?1:0,
     source:text(row.source),dependency:row.dependency==='Direct'&&!card.isc?'Direct':'Logistical',status,site:slot,damage:text(row.damage,500),
     uses:text(row.uses,120),check:row.check===true,grace:text(row.grace),phase:text(row.phase),
     acquisition:acquisition.includes(row.acquisition)?row.acquisition:'Scenario event'}];
   });
   return [{id:site.id,name:text(site.name)||'Installation',type:Object.hasOwn(profiles,site.type)?site.type:'Temporary camp',
    location:text(site.location),map:text(site.map),chain:text(site.chain),contract:text(site.contract),
    side:site.side==='Enemy'?'Enemy':'Friendly',engaged:text(site.engaged),importance:text(site.importance),wealth:text(site.wealth),
    logistics:Object.hasOwn(logistics,site.logistics)?site.logistics:'Standard',baseline:number(site.baseline),
    override:Number.isInteger(site.override)?number(site.override):null,starting:number(site.starting),permanent:text(site.permanent,1000),sites,assets,engineering:FieldEngineering.restore(site.engineering),
    log:(Array.isArray(site.log)?site.log:[]).slice(-500).filter(row=>row&&typeof row.note==='string').map(row=>({phase:text(row.phase),note:text(row.note,500),cost:number(row.cost)})),
    supplements:Object.fromEntries(Object.entries(site.supplements||{}).slice(-120).map(([key,value])=>[key,number(value)])),
    enemyBudgets:Object.fromEntries(Object.entries(site.enemyBudgets||{}).slice(-120).map(([key,value])=>[key,number(value)]))}];
  });
 }
 function related(entry,site){
  return site.contract===entry.signedAt||Boolean(entry.contract.chainId&&site.chain===entry.contract.chainId&&
   site.location.toLowerCase()===(entry.contract.location||'').trim().toLowerCase());
 }
 const installationsFor=entry=>state.installations.filter(site=>related(entry,site));
 function stats(site,phase=''){
  const facilities=site.assets.filter(row=>live(row)&&assetCard(row.card)?.isc);
  const capacities=new Map([['baseline',site.baseline],['supplement',site.supplements[phase]||0],
   ...facilities.map(row=>[row.id,assetCard(row.card).isc])]);
  const total=site.baseline+facilities.reduce((sum,row)=>sum+assetCard(row.card).isc,0);
  const usage=new Map();
  const available=new Set();
  let used=0;
  for(const row of site.assets){
   if(['Destroyed','Removed','Under construction','Under repair'].includes(row.status)||assetCard(row.card)?.isc)continue;
   used+=row.cost;
   if(!live(row))continue;
   if(row.grace&&row.grace===phase&&row.dependency==='Logistical'){available.add(row.id);continue;}
   if(row.dependency==='Direct'&&row.source==='supplement')continue;
   const load=(usage.get(row.source)||0)+row.cost;
   if(capacities.has(row.source)&&load<=capacities.get(row.source)){usage.set(row.source,load);available.add(row.id);}
  }
  return {total,used,remaining:Math.max(0,total-used),excess:Math.max(0,used-total),facilities,capacities,usage,available};
 }
 function generate(entry,side,type,condition,override=null){
  const seed=[...(entry.offerId||entry.signedAt)+side+type].reduce((sum,char)=>Math.imul(sum,31)+char.charCodeAt(0),0)>>>0;
  let n=seed;
  const random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  const [low,high,count]=profiles[type];
  const target=low+Math.floor(random()*(high-low+1));
  const site={id:crypto.randomUUID(),side,name:type+' on '+(entry.contract.location||'the contract world'),type,contract:entry.signedAt,
   chain:entry.contract.chainId||'',location:(entry.contract.location||'').trim(),map:'',importance:high>=60?'Strategic':'Local',
   wealth:condition==='Poorly supplied'?'Limited':high>=60?'Substantial':'Moderate',logistics:condition,override,baseline:0,starting:0,
   permanent:high>=60?'Permanent workshops and protected utilities included in baseline ISC.':'',sites:Array.from({length:count},(_,i)=>'Site '+(i+1)),
   assets:[],engineering:[],log:[],supplements:{},enemyBudgets:{},engaged:''};
  const preferred=condition==='Poorly supplied'?
   ['asset-mg-nest','asset-primitive-twin-aa-cannon','asset-foot','asset-primitive-heavy-aa-battery','asset-vedette']:
   ['asset-mg-nest','asset-foot','asset-light-aa-gun-emplacement','asset-medium-emplacement','asset-vedette','asset-lrm-carrier','asset-j-edgar'];
  const year=Number(entry.campaignDate?.slice(0,4))||3050;
  const cards=preferred.map(assetCard).filter(card=>card&&card.introductionYear<=year);
  for(let i=0;i<8;i++){
   const candidates=cards.filter(card=>card.costs[0]<=target-site.starting&&(!isFixed(card)||site.assets.filter(row=>row.site).length<site.sites.length));
   if(!candidates.length)break;
   const card=candidates[Math.floor(random()*candidates.length)];
   const row=makeAsset(card,0,'Organic garrison','1');
   if(isFixed(card))row.site=site.sites[site.assets.filter(item=>item.site).length];
   row.source='baseline';site.assets.push(row);site.starting+=row.cost;
  }
  site.baseline=override??Math.round(site.starting*logistics[condition]);
  if(override===null&&high>=25&&site.baseline>=40&&site.assets.filter(row=>row.site).length<site.sites.length){
   const card=site.baseline>=100?facilities[1]:facilities[0];
   const support=makeAsset(card,0,'Organic garrison','1');
   support.site=site.sites[site.assets.filter(row=>row.site).length];
   site.baseline-=card.isc;
   let linked=0;
   for(const row of site.assets.filter(item=>item.dependency==='Direct')){
    if(linked+row.cost<=card.isc){row.source=support.id;linked+=row.cost;}
   }
   site.assets.unshift(support);
  }
  site.log.push({phase:'1',note:'Generated organic garrison · '+site.starting+' IBSP',cost:0});
  return site;
 }
 function makeAsset(card,grade,kind,phase){
  const cost=card.costs[grade]??card.costs[0];
  return {id:crypto.randomUUID(),card:card.id,grade,cost,originalCost:cost,status:'Operational',source:'',
   dependency:directByDefault(card)?'Direct':'Logistical',site:'',damage:'',uses:'',check:false,grace:'',phase,acquisition:kind};
 }
 function auto(entry){
  if(!/defen[ds]|garrison|security duty|relief duty|assault|siege|landing corridor|\bSEAD\b|\bDEAD\b/i.test(entry.contract.action||''))return;
  const side=/assault|siege|landing corridor|\bSEAD\b|\bDEAD\b/i.test(entry.contract.action||'')?'Enemy':'Friendly';
  if(installationsFor(entry).some(site=>site.side===side))return;
  const scale=number(entry.contract.scale,100);
  const condition=scale>=5?'Well-supported':scale<=1?'Poorly supplied':'Standard';
  state.installations.push(generate(entry,side,scale>=5?'Forward operating base':scale>=3?'Small military station':'Mining outpost',condition));
 }
 function destroy(site,row,phase){
  const affected=stats(site,phase).available;
  row.status='Destroyed';row.check=false;row.grace='';
  if(!assetCard(row.card).isc)return;
  for(const dependent of site.assets.filter(asset=>asset.source===row.id&&live(asset))){
   if(dependent.dependency==='Direct'){dependent.status='Nonfunctional';dependent.check=true;dependent.grace='';}
   else if(affected.has(dependent.id)&&site.engaged===phase)dependent.grace=phase;
  }
 }
 function canAssign(site,row,source,dependency,phase,cost=row.cost){
  if(!source)return true;
  if(dependency==='Direct'&&source==='supplement')return false;
  const {capacities}=stats(site,phase);
  const assigned=site.assets.filter(asset=>asset!==row&&asset.source===source&&!['Destroyed','Removed','Under repair','Under construction'].includes(asset.status))
   .reduce((sum,asset)=>sum+asset.cost,0);
  return capacities.has(source)&&assigned+cost<=capacities.get(source);
 }
 const phaseContext=entry=>BattlefieldSupport.infrastructurePhase(entry);
 function act(event){
  const form=event.target;
  if(!form.dataset.infrastructure)return false;
  event.preventDefault();
  const entry=activeContract();
  if(!entry)return true;
  const data=new FormData(form),type=form.dataset.infrastructure;
  const get=name=>String(data.get(name)||'').trim();
  const context=phaseContext(entry),phase=phaseKey(entry,context.month);
  const site=installationsFor(entry).find(item=>item.id===form.dataset.site);
  const reject=message=>{notify(message);return true;};
  const done=message=>{save();render();notify(message);return true;};
  if(type==='create'){
   const profile=get('type'),condition=get('condition');
   if(!Object.hasOwn(profiles,profile)||!Object.hasOwn(logistics,condition)||state.installations.length>=300)return reject('Choose a valid installation profile.');
   const override=get('baseline')===''?null:number(get('baseline'));
   const next=generate(entry,get('side')==='Enemy'?'Enemy':'Friendly',profile,condition,override);
   next.name=text(get('name'))||next.name;next.map=text(get('map'));state.installations.push(next);
   entry.objectives=MissionObjectives.withInfrastructure(entry.objectives,installationsFor(entry));
   BattlefieldSupport.applyInfrastructureSchedule(entry);
   return done('Installation generated.');
  }
  if(!site)return true;
  const row=site.assets.find(item=>item.id===form.dataset.asset);
  const record=(note,cost=0)=>{site.log.push({phase,note,cost});if(site.log.length>500)site.log.shift();};
  const enemyCommitted=()=>site.log.filter(row=>row.phase===phase).reduce((sum,row)=>sum+row.cost,0);
  const spend=(cost,kind)=>site.side==='Friendly'?BattlefieldSupport.spendInfrastructure(entry,cost,kind):
   !context.quiet&&enemyCommitted()+cost<=(site.enemyBudgets?.[phase]||0);
  if(type.startsWith('fe-')){
   lastEngineeringSite=site.id;
   const fund=cost=>site.side==='Friendly'?BattlefieldSupport.spendInfrastructure(entry,cost,'engineering'):
    enemyCommitted()+cost<=(site.enemyBudgets?.[phase]||0);
   const error=FieldEngineering.act(type,site,data,phase,fund,record);
   return error?reject(error):done('Field engineering record saved.');
  }
  if(type==='enemy-budget'){
   const amount=number(get('cost'));
   if(site.side!=='Enemy'||amount<enemyCommitted())return reject('Enter an enemy allowance that covers existing commitments for this phase.');
   (site.enemyBudgets??={})[phase]=amount;
   return done('Enemy standard BSP allowance recorded.');
  }
  if(type==='settings'){
   site.name=text(get('name'))||site.name;site.map=text(get('map'));site.permanent=text(get('permanent'),1000);
   const added=text(get('site'));
   if(added&&!site.sites.includes(added)&&site.sites.length<100)site.sites.push(added);
   return done('Installation details saved.');
  }
  if(type==='phase'){
   if((data.has('quiet')&&installationsFor(entry).some(item=>item.engaged===phase))||!BattlefieldSupport.setInfrastructureQuiet(entry,data.has('quiet')))return reject('A phase with BSP commitments cannot change type.');
   return done(data.has('quiet')?'Quiet phase recorded.':'Combat phase recorded.');
  }
  if(type==='baseline'){
   if(!get('reason')||get('baseline')==='')return reject('Enter a scenario event and its new baseline ISC.');
   site.baseline=number(get('baseline'));site.override=site.baseline;record('Baseline ISC set to '+site.baseline+' · '+get('reason'));
   return done('Scenario event recorded.');
  }
  if(type==='supplement'){
   const amount=number(get('cost'));
   if(!amount||!spend(amount,'sustainment'))return reject('Insufficient standard BSP for supplemental sustainment.');
   site.supplements[phase]=(site.supplements[phase]||0)+amount;record('Supplemental sustainment for engagement',amount);
   return done('Supplemental capacity funded for this engagement.');
  }
  if(type==='end-engagement'){
   site.engaged='';record('Garrison engagement ended');return done('Engagement ended. Support assignments can be changed.');
  }
  if(type==='deploy'){
   if(context.quiet)return reject('Quiet phases do not have combat deployments.');
   const summary=stats(site,phase);
   if(site.assets.some(item=>item.check))return reject('Resolve the pending linked Destroy Checks.');
   if(site.assets.some(item=>!assetCard(item.card).isc&&live(item)&&!summary.available.has(item.id)&&item.source!=='hold'))
    return reject('Assign each live asset to an available source or designate it Held back.');
   site.engaged=phase;
   record('Deployment checked · '+summary.available.size+' supported military assets');
   return done('Garrison deployment confirmed.');
  }
  if(type==='purchase'||type==='upgrade'){
   if(site.assets.length>=300&&type==='purchase')return reject('The installation roster is full.');
   const card=assetCard(get('card'));
   if(!card)return reject('Choose an eligible military asset.');
   const grade=get('grade')==='1'&&card.costs[1]?1:0;
   const kind=get('acquisition')||'Standard BSP';
   if(type==='upgrade'&&(!row||row.check||!live(row)||card.kind!==assetCard(row.card).kind))return reject('Choose a surviving asset of the same class to upgrade.');
   const slot=get('site')||row?.site||'';
   if(isFixed(card)&&(!site.sites.includes(slot)||site.assets.some(item=>item!==row&&item.site===slot&&!['Destroyed','Removed'].includes(item.status))))return reject('Choose a free approved construction site.');
   const next=makeAsset(card,grade,acquisition.includes(kind)?kind:'Standard BSP',phase);
   const price=type==='upgrade'?Math.max(0,next.cost-row.cost):next.cost;
   if(type==='upgrade'&&card.isc&&site.assets.filter(asset=>asset.source===row.id&&!['Destroyed','Removed'].includes(asset.status)).reduce((sum,asset)=>sum+asset.cost,0)>card.isc)return reject('Reassign excess dependents before downgrading this facility.');
   if(next.acquisition==='Standard BSP'&&!spend(price,type==='upgrade'||get('replacement')?'repair':'construction'))return reject('Insufficient standard BSP or no confirmed combat deployment.');
   next.site=isFixed(card)?slot:'';
   if(data.has('construction'))next.status='Under construction';
   if(type==='upgrade'){
    const isFacility=Boolean(card.isc);
    const keepSource=!isFacility&&canAssign(site,row,row.source,next.dependency,phase,next.cost);
    Object.assign(row,{card:next.card,grade:next.grade,cost:next.cost,site:next.site,dependency:next.dependency,
     source:keepSource?row.source:'',grace:''});
   }else site.assets.push(next);
   record((type==='upgrade'?'Upgraded ':get('replacement')?'Replaced with ':'Acquired ')+card.name,next.acquisition==='Standard BSP'?price:0);
   return done('Installation asset saved.');
  }
  if(!row||['Destroyed','Removed'].includes(row.status))return reject('This asset is no longer available.');
  const card=assetCard(row.card);
  if(type==='check'){
   if(!row.check)return true;
   row.check=false;
   if(get('result')==='destroyed')destroy(site,row,phase);
   record(card.name+' linked Destroy Check · '+(row.status==='Destroyed'?'destroyed':'survived, nonfunctional'));
   return done('Destroy Check recorded.');
  }
  if(type==='asset'){
   const action=get('operation');
   if(row.check)return reject('Record the linked Destroy Check first.');
   if(action==='destroy'){
    destroy(site,row,phase);record(card.name+' destroyed');
    return done(card.isc?'Support facility destroyed. Review the pending linked Destroy Checks.':'Asset destroyed.');
   }
   if(action==='remove'){
    if(card.isc&&site.assets.some(asset=>asset.source===row.id&&live(asset)))return reject('Reassign dependent assets before removing this facility.');
    row.status='Removed';record(card.name+' removed');return done('Asset removed.');
   }
   if(action==='complete'&&['Under construction','Under repair'].includes(row.status)){row.status='Operational';record(card.name+' completed');return done('Work completed.');}
   if(action==='repair'){
    const cost=number(get('cost'));
    if(row.status!=='Damaged'||!cost||!spend(cost,'repair'))return reject('Enter the approved repair BSP cost for a damaged asset during a funded deployment.');
    row.status='Under repair';record('Repairs funded for '+card.name,cost);return done('Repair funded. Mark complete when work finishes.');
   }
   row.damage=text(get('damage'),500);row.uses=text(get('uses'));
   if(live(row)&&row.damage)row.status='Damaged';
   return done('Combat state saved.');
  }
  if(type==='assign'&&!card.isc){
   if(site.engaged===phase)return reject('End the engagement before changing support assignments.');
   const source=get('source'),dependency=get('dependency')==='Direct'?'Direct':'Logistical';
   if(source!=='hold'&&!canAssign(site,row,source,dependency,phase))return reject('That support source cannot sustain this asset.');
   if(row.status==='Nonfunctional'&&(!source||source==='hold'||!data.has('connection')))return reject('Confirm the physical connection has been restored.');
   if(/^Primitive/i.test(card.name)&&dependency==='Direct')return reject('Primitive defenses use logistical support.');
   row.source=source;row.dependency=dependency;row.grace='';
   if(['Nonfunctional','Unsupported'].includes(row.status)&&source!=='hold')row.status=row.damage?'Damaged':'Operational';
   record(card.name+' support reassigned · '+dependency);
   return done('Support assignment saved.');
  }
  return true;
 }

 function renderSites(entry){
  const current=activeContract()===entry;
  const context=phaseContext(entry),phase=phaseKey(entry,context.month);
  const sites=installationsFor(entry);
  const option=(value,label=value,selected=false)=>'<option value="'+esc(value)+'"'+(selected?' selected':'')+'>'+esc(label)+'</option>';
  const field=(name,label,value='',type='text')=>'<label>'+esc(label)+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'"'+(type==='number'?' min="0" max="100000" step="1"':' maxlength="120"')+'></label>';
  const form=(action,site,html,row)=>'<form class="fields" data-infrastructure="'+action+'"'+(site?' data-site="'+esc(site.id)+'"':'')+
   (row?' data-asset="'+esc(row.id)+'"':'')+'>'+html+'</form>';
  const submit=label=>'<div><button type="submit">'+esc(label)+'</button></div>';
  const listOptions=(values,selected)=>values.map(value=>option(value,value,selected===value)).join('');
  const pickAsset=cards=>'<label>Asset<select name="card" required>'+cards.map(card=>option(card.id,card.name+' · '+card.costs.join('/')+' BSP')).join('')+'</select></label>';
  const chooseSite=site=>'<label>Construction site<select name="site">'+option('','Select a site')+listOptions(site.sites)+'</select></label>';
  const grade='<label>Crew<select name="grade">'+option('0','Regular')+option('1','Veteran')+'</select></label>';
  const origin=side=>'<label>Acquisition source<select name="acquisition">'+listOptions(acquisition,side==='Enemy'?'Scenario event':'Standard BSP')+'</select></label>';
  const year=Number(entry.campaignDate?.slice(0,4))||3050;
  const cards=BattlefieldSupport.infrastructureCards().filter(card=>card.introductionYear<=year);
  const add=current?'<details><summary>Generate an installation</summary>'+form('create',null,
   field('name','Name')+field('map','Battlefield or map ID')+
   '<label>Side<select name="side">'+listOptions(['Friendly','Enemy'])+'</select></label><label>Profile<select name="type">'+listOptions(Object.keys(profiles))+
   '</select></label><label>Logistics<select name="condition">'+listOptions(Object.keys(logistics),'Standard')+'</select></label>'+
   field('baseline','Baseline ISC override (optional)','','number')+submit('Generate installation'))+'</details>':'';
  const content=sites.map(site=>{
   const s=stats(site,phase);
   const facilityById=new Map(site.assets.filter(row=>assetCard(row.card).isc).map(row=>[row.id,assetCard(row.card).name]));
   const sourceLabel=id=>({baseline:'Baseline infrastructure',supplement:'Supplemental BSP',hold:'Held back'}[id]||facilityById.get(id)||'Unassigned');
   const sourceOptions=row=>[...s.capacities].map(([id,capacity])=>option(id,sourceLabel(id)+' · '+(capacity-(s.usage.get(id)||0))+' ISC free',row.source===id)).join('');
   const purchase=current?'<details><summary>Construct, acquire or replace</summary>'+form('purchase',site,pickAsset(cards)+grade+origin(site.side)+chooseSite(site)+
    '<label class="inline-check"><input type="checkbox" name="construction"> Under construction</label><label class="inline-check"><input type="checkbox" name="replacement"> Replacement</label>'+submit('Acquire asset'))+'</details>':'';
   const details=current?'<details><summary>Installation details and scenario events</summary>'+form('settings',site,
    field('name','Name',site.name)+field('map','Battlefield or map ID',site.map)+field('permanent','Permanent infrastructure',site.permanent)+field('site','Add approved site')+submit('Save details'))+
    form('baseline',site,field('baseline','New baseline ISC','','number')+field('reason','Scenario event')+submit('Record baseline change'))+'</details>':'';
   const rows=site.assets.map(row=>{
    const card=assetCard(row.card);
    const shownStatus=!card.isc&&live(row)&&!s.available.has(row.id)?'Unsupported':row.status;
    const assigned=card.isc?site.assets.filter(asset=>asset.source===row.id&&!['Destroyed','Removed'].includes(asset.status)):[];
    const check=row.check?'<p><strong>Immediate normal Destroy Check required</strong> · DC '+esc(card.dc??'per card')+'</p>'+
     (current?form('check',site,'<label>Result<select name="result">'+option('survived','Survived')+option('destroyed','Destroyed')+'</select></label>'+submit('Record check'),row):''):'';
    const canEdit=current&&!row.check&&!['Destroyed','Removed'].includes(row.status);
    const assignment=canEdit&&!card.isc&&site.engaged!==phase?form('assign',site,
     '<label>Support source<select name="source">'+option('hold','Held back',row.source==='hold')+sourceOptions(row)+'</select></label>'+
     '<label>Dependency<select name="dependency">'+listOptions(['Logistical','Direct'],row.dependency)+'</select></label>'+
     (row.status==='Nonfunctional'?'<label class="inline-check"><input type="checkbox" name="connection" required> Physical connection restored</label>':'')+submit('Assign support'),row):'';
    const actions=canEdit?form('asset',site,field('damage','Damage',row.damage)+field('uses','Ammunition or uses left',row.uses)+
     '<label>Action<select name="operation">'+listOptions(['save','destroy','remove',...(row.status==='Damaged'?['repair']:[]),...(['Under repair','Under construction'].includes(row.status)?['complete']:[])])+
     '</select></label>'+field('cost','Approved repair BSP','','number')+submit('Record status'),row):'';
    const upgrade=canEdit&&live(row)?'<details><summary>Upgrade asset</summary>'+form('upgrade',site,pickAsset(cards.filter(candidate=>candidate.kind===card.kind))+grade+origin(site.side)+chooseSite(site)+submit('Apply upgrade'),row)+'</details>':'';
    return '<details class="row"'+(row.check?' open':'')+'><summary>'+esc(card.name+' · '+shownStatus+' · '+row.cost+' BSP')+'</summary>'+
     '<p>'+esc([row.acquisition,row.site,card.isc?'ISC'+card.isc:row.dependency+' · '+sourceLabel(row.source),row.damage,row.uses].filter(Boolean).join(' · '))+'</p>'+
     (assigned.length?'<ul>'+assigned.map(asset=>'<li>'+esc(assetCard(asset.card).name+' · '+asset.dependency+' · '+asset.cost+' ISC')+'</li>').join('')+'</ul>':'')+
     check+(assignment||actions||upgrade?assignment+actions+upgrade:'')+'</details>';
   }).join('');
   const organic=site.assets.filter(row=>row.acquisition==='Organic garrison'&&!assetCard(row.card).isc&&!['Destroyed','Removed'].includes(row.status)).reduce((sum,row)=>sum+row.cost,0);
   return '<section class="row"><h4>'+esc(site.name+' · '+site.side)+'</h4><p>'+esc([site.type,site.logistics,site.wealth,site.importance,site.map].filter(Boolean).join(' · '))+'</p>'+
    '<p>Organic garrison '+site.starting+' starting / '+organic+' current IBSP · Baseline '+site.baseline+' ISC · Additional '+(s.total-site.baseline)+
    ' · Total '+s.total+' · Used '+s.used+' · Unused '+s.remaining+' · Excess '+s.excess+'</p>'+
    (site.permanent?'<p>'+esc(site.permanent)+'</p>':'')+
    (current?form('phase',site,'<label class="inline-check"><input type="checkbox" name="quiet"'+(context.quiet?' checked':'')+'> Quiet phase</label>'+submit('Set phase type')):'')+
    (current&&site.side==='Enemy'?form('enemy-budget',site,
     field('cost','Enemy standard BSP allowance',site.enemyBudgets?.[phase]||'','number')+submit('Set enemy allowance')):'')+
    (current&&!context.quiet?form('supplement',site,field('cost','Supplemental BSP','','number')+submit('Fund sustainment')):'')+
    details+FieldEngineering.render(site,{current,engaged:site.engaged===phase,expanded:current&&lastEngineeringSite===site.id,form,field,option,submit})+purchase+rows+
    (current&&!context.quiet?(site.engaged===phase?form('end-engagement',site,submit('End garrison engagement')):form('deploy',site,submit('Confirm garrison deployment'))):'')+
    (site.log.length?'<details><summary>Infrastructure log</summary><ul>'+site.log.slice().reverse().map(item=>'<li>'+esc(item.note)+(item.cost?' · '+item.cost+' BSP':'')+'</li>').join('')+'</ul></details>':'')+'</section>';
  }).join('');
  return content||add?'<details class="sheet"'+(current&&sites.some(site=>site.id===lastEngineeringSite)?' open':'')+'><summary>Installations and organic garrisons'+(sites.length?' ('+sites.length+')':'')+'</summary>'+
   (sites.length?'<details><summary>Phase briefings</summary><ul>'+phaseBriefings(entry).map(line=>'<li>'+esc(line)+'</li>').join('')+'</ul></details>':'')+
   (current&&sites.length?'<p>Phase '+context.month+' · '+(context.quiet?'Quiet':'Combat')+' · '+context.budget+' standard BSP · Construction '+context.construction+
     ' · Repairs/replacement '+context.repair+' · Supplemental '+context.sustainment+' · Field Engineering '+context.engineering+' · '+context.remaining+' BSP unallocated</p>':'')+add+content+'</details>':'';
 }
 function phaseBriefings(entry){
  const sites=installationsFor(entry);
  if(!sites.length)return [];
  const timeline=BattlefieldSupport.infrastructureSchedule(entry);
  const site=sites[0];
  const friendly=['Secure the approach and establish a defensive perimeter.',
   'Protect maintenance and resupply assets while the garrison reorganizes.',
   'Hold the installation and preserve its support network until relief arrives.'];
  const enemy=['Reconnoiter approaches and identify support dependencies.',
   'Disrupt the support network and isolate the garrison.',
   'Secure or disable the installation before opposing reinforcements arrive.'];
  let engagement=0;
  return timeline.map(({month,quiet})=>'Phase '+month+'/'+timeline.length+' · '+(quiet?'Quiet · standard BSP may fund Field Engineering and minefields. Previously funded work may continue.':
   site.name+' · '+(site.side==='Enemy'?enemy:friendly)[engagement++%3]));
 }
 function briefing(entry){
  return installationsFor(entry).map(site=>{
   const summary=stats(site,phaseKey(entry,phaseContext(entry).month));
   return site.name+' ('+site.side+') · '+site.starting+' starting IBSP · '+summary.total+' ISC\n'+site.assets.map(row=>assetCard(row.card).name+' · '+row.status+' · '+row.cost+' BSP').join('\n')+
    (site.engineering.length?'\nField Engineering · Map '+(site.map||site.name)+'\n'+FieldEngineering.briefing(site):'');
  }).concat(phaseBriefings(entry)).join('\n\n');
 }
 return {facilities,permanentCard,restore,stats,generate,auto,installationsFor,act,renderSites,briefing};
})();
