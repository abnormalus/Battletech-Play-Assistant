
'use strict';
const fields = {
 force: [['name','Force name'],['commander','Commanding officer'],['scale','Scale','number'],['bv','Available BV','number'],['bsp','Battlefield Support Points','number']],
 contract: [['name','Contract name'],['employer','Employer'],['parentFaction','Parent faction'],['opforFaction','OPFOR faction'],['location','Contract location'],['action','Type of action'],['scale','Scale','number'],['base','Base pay %','number'],['baseSP','Base pay SP','number'],['support','Support %','number'],['supportMode','Support type'],['supportSP','Support SP','number'],['transport','Transportation %','number'],['transportSP','Transportation SP','number'],['salvage','Salvage %','number'],['salvageMode','Salvage type'],['salvageSP','Salvage SP','number'],['command','Command terms'],['months','Length in months','number'],['starting','Starting warchest SP','number'],['reputation','Starting reputation','number'],['brief','Mission briefing','textarea'],['planning','Offer logistics','textarea'],['infrastructureTracks','Planned combat engagements'],['infrastructureTransit','Transit phases'],['chainName','Chain name'],['chainPart','Chapter','number'],['chainTotal','Total chapters','number'],['chainCarryover','Incoming battlefield effects','textarea'],['chainId','Generated chain ID'],['chainTempo','Repair window'],['chainReward','Personnel reward'],['prototypeTransfer','Prototype retention terms'],['prototypePlatform','Prototype platform'],['militiaUnits','Militia detachment'],['militiaShare','Militia deployment share'],['militiaMinimum','Minimum militia survivors']],
 employment: [['employer','Employer'],['unit','Unit'],['assignment','Assignment'],['forces','Forces committed'],['from','Start date','date'],['until','End date','date'],['location','Reporting location'],['transport','Transportation coverage %','number'],['pay','Monthly remuneration SP','number'],['support','Support and repairs'],['salvage','Salvage terms'],['command','Command rights'],['terms','Additional terms','textarea'],['employerSignature','Employer signatory'],['unitSignature','Unit signatory']],
 roster: [['unit','Unit / variant'],['bv','Battle Value','number'],['scrap','Scrap value SP','number'],['abilities','Unit abilities'],['damage','Damage','textarea'],['repair','Repair status'],['notes','In-play notes','textarea']],
 pilots: [['name','Name'],['gunnery','Gunnery','number'],['piloting','Piloting','number'],['advance','Advances','number'],['experience','Experience'],['training','Training history','textarea'],['availability','Availability'],['special','Existing ability notes','textarea'],['legacySpaSlots','Existing noted ability count','number'],['legacySpaPoints','Existing noted SPA points','number']],
 ledger: [['date','Date','date'],['month','Month'],['event','Event'],['cost','Cost SP','number'],['cover','Coverage SP','number'],['paid','Paid SP','number'],['rep','Rep change','number'],['notes','Notes']]
};

const negotiationTerms = {
 pay: {label:'Base pay',values:[null,50,55,60,70,80,90,100,110,120,130,150,175,200],format:v=>v+'%'},
 support: {label:'Support',values:[null,'None','Straight / 20%','Straight / 40%','Straight / 60%','Straight / 80%','Straight / 100%','Battle / 10%','Battle / 20%','Battle / 30%','Battle / 40%','Battle / 50%','Battle / 75%','Battle / 100%']},
 salvage: {label:'Salvage',values:[null,'None',null,'Exchange','10%','20%','30%','40%','50%','60%','70%','80%','90%','100%']},
 transport: {label:'Transportation',values:[null,null,null,null,null,0,25,50,75,100],format:v=>v+'%'},
 command: {label:'Command rights',values:[null,null,null,'Integrated',null,null,null,'House','Liaison',null,null,'Independent']}
};
function validSteps(raw) {
 const steps={};
 for(const [key,term] of Object.entries(negotiationTerms)){
   const step=raw?.[key];
   if(!Number.isInteger(step)||term.values[step]==null)return null;
   steps[key]=step;
 }
 return steps;
}
function reputation() {
 return numeric(state.contract.reputation)+state.ledger.reduce((sum,row)=>sum+numeric(row.rep),0);
}
function negotiate(base,steps,rep,scale) {
 const distance=Object.keys(negotiationTerms).map(key=>steps[key]-base[key]);
 const credits=distance.reduce((sum,n)=>sum+Math.floor(Math.max(0,-n)/2),0);
 const upgrades=distance.reduce((sum,n)=>sum+Math.max(0,n),0);
 const available=Math.max(0,Math.min(Math.floor(rep),2*scale));
 const used=Math.max(0,upgrades-credits);
 return {credits,upgrades,available,used,valid:credits<=2&&used<=available};
}
function currentNegotiation(draft=state.draft) {
 return draft?negotiate(draft.base,draft.steps,reputation(),draft.scale):null;
}
function termLabel(term,step) {
 const value=term.values[step];
 return term.format?term.format(value):value;
}
function negotiationPanel() {
 const draft=state.draft;
 if(!draft)return '';
 const budget=currentNegotiation();
 const controls=Object.entries(negotiationTerms).filter(([key])=>key!=='transport'||draft.travels).map(([key,term])=>{
   const options=term.values.map((value,i)=>value==null?'':'<option value="'+i+'"'+(i===draft.steps[key]?' selected':'')+'>Step '+i+' · '+esc(termLabel(term,i))+'</option>').join('');
   return '<label>'+term.label+'<select data-negotiation="'+key+'">'+options+'</select><small>Offered step '+draft.base[key]+' · '+esc(termLabel(term,draft.base[key]))+'</small></label>';
 }).join('');
 return '<section class="sheet"><h2>Negotiate terms</h2><p>Reputation steps used <strong>'+budget.used+' / '+budget.available+'</strong> · Concession credits <strong>'+budget.credits+' / 2</strong> · Upgrade steps <strong>'+budget.upgrades+'</strong></p>'+
 '<p>Lower a different term by two steps to earn one upgrade step. You can make up to two exchanges. Gaps in the table still count toward the distance between steps.</p>'+
 '<div class="fields">'+controls+'</div><div class="actions board-actions"><button data-action="reset-negotiation">Reset terms</button><button data-action="manual-terms">Edit terms manually</button></div>'+
 (!budget.valid?'<p role="alert">Adjust concessions or upgrades before signing. The current terms exceed the negotiation limits.</p>':'')+'</section>';
}
function applyNegotiatedTerms(contract,draft) {
 if(!draft)return {...contract};
 const s=draft.steps;
 const base=negotiationTerms.pay.values[s.pay];
 const support=s.support===1?0:Number(negotiationTerms.support.values[s.support].match(/\d+/)[0]);
 const transport=draft.travels?negotiationTerms.transport.values[s.transport]:0;
 const salvage=s.salvage>=4?(s.salvage-3)*10:0;
 return {...contract,scale:String(draft.scale),base:String(base),baseSP:String(Math.floor(500*draft.scale*base/100)),
  support:String(support),supportMode:s.support===1?'None':s.support<=6?'Straight':'Battle',
  transport:String(transport),transportSP:String(Math.floor(draft.grossTravel*transport/100)),
  salvage:s.salvage===3?'':String(salvage),salvageMode:s.salvage===1?'None':s.salvage===3?'Exchange':'Share',
  command:negotiationTerms.command.values[s.command]};
}
function contractKey(contract) {
 return JSON.stringify(['name','employer','location','action','months','base','supportMode','support','transport','salvageMode','salvage','command']
  .map(key=>contract[key]||''));
}
function activeContract(){return state.history.findLast(entry=>!entry.resolution);}
const chainFields=['chainName','chainPart','chainTotal','chainCarryover','chainId','chainTempo','chainReward'];
const defenseOutcomes={
 'Complete success':'Designated enemy aerospace defenses are unavailable.',
 'Partial success':'Some enemy aerospace defenses remain operational.',
 'Temporary suppression':'Friendly aerospace support is available during a limited window.',
 'Capture intact':'The employer acquires functioning defensive assets.',
 'Failure':'The enemy retains its air-defense network.'
};
function contractChain(contract){
 const name=String(contract.chainName||'').trim();
 const part=Number(contract.chainPart),total=Number(contract.chainTotal);
 return name&&Number.isInteger(part)&&Number.isInteger(total)&&part>=1&&part<=total&&total>=2&&total<=99?{name,part,total}:null;
}
function chainTitle(contract){
 const chain=contractChain(contract);
 return chain?chain.name+' · Chapter '+chain.part+' / '+chain.total:'';
}
function defenseEffects(resolution){
 if(!resolution)return '';
 return [defenseOutcomes[resolution.airDefenseOutcome],resolution.radarDisabled?'Designated enemy radar detection and spotting are unavailable.':'',resolution.airDefenseNotes].filter(Boolean).join(' ');
}
function nextChapter(entry){
 if(!entry?.resolution)return null;
 const chain=contractChain(entry.contract);
 if(!chain||chain.part>=chain.total)return null;
 const effect=defenseEffects(entry.resolution)||('Previous contract outcome: '+entry.resolution.outcome+'. '+entry.resolution.notes).trim();
 return {version:1,chainName:chain.name,chainPart:String(chain.part+1),chainTotal:String(chain.total),chainId:entry.contract.chainId||'',chainCarryover:
  (entry.company?entry.company+' · ':'')+entry.contract.name+'\n'+effect};
}
async function copyChapter(record){
 const text=JSON.stringify(record);
 try{await navigator.clipboard.writeText(text);notify('Chapter handoff copied. Paste it from Contract chain in the next company.');}
 catch{prompt('Copy this chapter handoff for the next company.',text);}
}
function applyChapter(data){
 if(activeContract()){notify('Resolve the active contract before applying a chapter handoff.');return;}
 if(data?.version!==1||!contractChain(data)){notify('Choose a valid chapter handoff.');return;}
 const values=Object.fromEntries(chainFields.map(key=>[key,String(data[key]??'').slice(0,key==='chainCarryover'?12000:120)]));
 Object.assign(state.contract,values);
 active='contract';save();render();notify('Chapter handoff applied. Load or edit the next contract before signing.');
}
function chainControls(){
 return '<details class="sheet"'+(state.contract.chainName?' open':'')+'><summary>Contract chain</summary>'+
  '<div class="fields">'+fields.contract.filter(([key])=>chainFields.slice(0,3).includes(key)).map(field=>control('contract',field)).join('')+'</div>'+
  control('contract',fields.contract.find(([key])=>key==='chainCarryover'))+
  '<button type="button" data-action="import-chapter">Paste chapter handoff</button></details>';
}
const chainPaths={
 success:[
  ['Press the Advantage','Assault','Capture an enemy staging position before reinforcements arrive.'],
  ['Consolidate Gains','Defend','Hold the position secured in the previous chapter until relief arrives.']
 ],
 consolidation:[
  ['Cut Off Reinforcements','Intercept','Prevent the enemy relief column from reaching the contested sector.'],
  ['Secure Resupply','Escort','Bring a resupply convoy through the newly secured route.']
 ],
 recovery:[
  ['Reopen the Route','Assault','Capture an alternate route around the position lost in the previous operation.'],
  ['Rally the Defenders','Defend','Protect a rally point until scattered friendly units can regroup.']
 ],
 setback:[
  ['Recover the Initiative','Recon','Locate the position that stopped the previous operation and extract with the intelligence.'],
  ['Cover the Withdrawal','Escort','Escort surviving allied units out of the contested sector.']
 ],
 'Complete success':[
  ['Exploit the Opening','Open Landing Corridor','Secure a DropShip landing zone through the cleared airspace.'],
  ['Protect the Air Corridor','Defend','Keep the open approach secure against an enemy counterattack.']
 ],
 'Partial success':[
  ['Finish the Suppression','SEAD','Disable the remaining aerospace defenses.'],
  ['Find an Alternate Approach','Recon','Map a route outside the coverage of surviving defenses.']
 ],
 'Temporary suppression':[
  ['Exploit the Window','Open Landing Corridor','Secure the DropShip approach before the defenses return online.'],
  ['Extend the Window','DEAD','Destroy the temporarily suppressed defenses before they can resume operations.']
 ],
 'Capture intact':[
  ['Hold the Captured Defenses','Defend','Protect the captured installations from a counterattack.'],
  ['Use the Captured Network','Establish Air Superiority','Support friendly aerospace assets and eliminate remaining defenses.']
 ],
 challenge:[
  ['Accept the Formal Challenge','Assault','Defeat the Clan Star in a declared engagement under the agreed terms. A skilled pilot joins on victory.','pilot'],
  ['Raid the Staging Camp','Strike','Ambush the Clan Star in its staging camp before it deploys.']
 ]
};
const repairWindows={
 none:'Immediate redeployment. Carry all damage forward. No repairs before deployment.',
 armor:'Armor repairs only. Carry internal damage and destroyed equipment forward.',
 normal:'Standard repair window.'
};
function chainBranches(entry){
 const next=nextChapter(entry);
 if(!next?.chainId||state.history.some(({contract})=>contract.chainId===next.chainId&&Number(contract.chainPart)>=Number(next.chainPart)))return [];
 const result=entry.resolution,part=Number(next.chainPart);
 const challenge=part===2&&result.outcome==='Completed'&&/\bClan\b/i.test(entry.contract.brief||'');
 const success=result.outcome==='Completed'&&result.airDefenseOutcome!=='Failure';
 const standard=success?(part%2?chainPaths.consolidation:chainPaths.success):(part%2?chainPaths.recovery:chainPaths.setback);
 const paths=challenge?chainPaths.challenge:(!betrayalAccepted(entry)&&chainPaths[result.airDefenseOutcome])||standard;
 const tempos=part%2?['armor','normal']:['none','armor'];
 return paths.map(([name,action,objective,chainReward],index)=>({
  ...next,name,action,objective,chainReward:chainReward||'',chainTempo:tempos[index]
 }));
}
function loadChainBranch(entry,index){
 if(activeContract()){notify('Resolve the active contract before loading a branch.');return;}
 const branch=chainBranches(entry)[index];
 if(!branch||!confirm('Load this branch as the current unsigned contract?'))return;
 const {starting,reputation}=state.contract;
 const id=branch.chainId+'-'+branch.chainPart+'-'+index;
 const seed=[...id].reduce((hash,char)=>Math.imul(hash,31)+char.charCodeAt(0),0)>>>0;
 const inherited=entry.contract;
 const offer=ContractBoard.fromSeed({system:inherited.location,scale:inherited.scale,traveling:1},missionCatalog,seed).find(item=>!item.travels&&!item.militia&&!item.trial);
 const {name,action,objective,version,...chain}=branch;
 state.contract={...offerTerms(offer),...chain,starting,reputation,name,action,employer:inherited.employer,parentFaction:inherited.parentFaction,opforFaction:inherited.opforFaction,location:inherited.location,
  months:'1',planning:'Operational term: 1 month',infrastructureTracks:'1',infrastructureTransit:'0',
  brief:'Primary objective: '+objective+'\nRepair window: '+repairWindows[chain.chainTempo]};
 state.draft={id,base:{...offer.steps},steps:{...offer.steps},scale:offer.scale,grossTravel:0,travels:false};
 active='contract';save();render();
 BattlefieldSupport.beginOffer({id,name,months:1,scale:offer.scale});
}
function chainHistory(entry){
 const title=chainTitle(entry.contract),effect=defenseEffects(entry.resolution),next=nextChapter(entry);
 const index=state.history.indexOf(entry);
 const branches=chainBranches(entry);
 return (title?'<p><strong>'+esc(title)+'</strong></p>':'')+
  (!entry.resolution&&chainBonusAmount(entry.contract)?'<p>Chain bonus on successful finale · '+fmt.format(chainBonusAmount(entry.contract))+' SP</p>':'')+
  (entry.contract.chainCarryover?'<details><summary>Incoming battlefield effects</summary><pre>'+esc(entry.contract.chainCarryover)+'</pre></details>':'')+
  (effect?'<p><strong>Air-defense carryover</strong> · '+esc(effect)+'</p>':'')+
  (branches.length?'<h4>Next chapter offers</h4>'+branches.map((branch,i)=>'<p><strong>'+esc(branch.name)+'</strong> · '+esc(branch.objective)+'<br>'+esc(repairWindows[branch.chainTempo])+' <button type="button" data-action="load-chain-branch" data-index="'+index+'" data-branch="'+i+'">Load branch</button></p>').join(''):'')+
  (next&&(!next.chainId||branches.length)?'<div class="actions">'+(!next.chainId?'<button type="button" data-action="continue-chain" data-index="'+index+'">Set up next chapter</button>':'')+
   '<button type="button" data-action="copy-chapter" data-index="'+index+'">Copy chapter handoff</button></div>':'');
}
function isPrototypeTrial(contract){
 return contract?.action===ContractBoard.prototypeType;
}
function prototypeLoanName(contract){
 return 'Loaned prototype '+ContractBoard.prototypePlatform(contract.prototypePlatform);
}
function prototypeLoan(entry){
 return entry?.signedAt&&isPrototypeTrial(entry.contract)?state.roster.find(row=>row.prototypeLoan===entry.signedAt):undefined;
}
function militiaHistory(entry){
 const militia=ContractBoard.militiaPlan(entry.contract);
 if(!militia)return '';
 const entryIndex=state.history.indexOf(entry);
 const links=militia.units.map((unit,i)=>'<li><button type="button" data-action="militia-sheet" data-index="'+entryIndex+'" data-unit="'+i+'">'+esc(unit)+'</button>'+(militia.unitBV[i]?' · '+fmt.format(militia.unitBV[i])+' BV':'')+'</li>').join('');
 return '<details open><summary>'+(militia.adjustedBV===null?'Militia detachment':'Steiner assault detachment')+
  ' · Gunnery '+militia.gunnery+' / Piloting '+militia.piloting+'</summary><ul>'+links+'</ul>'+
  '<p>'+(militia.adjustedBV===null?militia.share+'% of the deployment BV cap reserved.':fmt.format(militia.adjustedBV)+' skill-adjusted BV deducted from deployment.')+'</p>'+
  (Number.isInteger(entry.resolution?.militiaSurvivors)?'<p>'+entry.resolution.militiaSurvivors+' of '+militia.units.length+' trainees survived.</p>':'')+'</details>';
}
async function viewMilitiaSheet(entry,index){
 const detachment=ContractBoard.militiaPlan(entry?.contract);
 const unit=detachment?.units[index];
 if(!unit)return;
 const crew={name:(detachment.adjustedBV===null?'Militia':'Steiner')+' trainee '+(index+1),
  gunnery:String(detachment.gunnery),piloting:String(detachment.piloting)};
 try{
  const {exact}=await MechLibrary.searchRoster(unit);
  if(exact){
   const {ref,config}=await MechLibrary.readRosterEntry(exact);
   MechLibrary.view(ref,config,undefined,crew);return;
  }
  MechLibrary.pick(unit,(ref,title,bv,details)=>MechLibrary.view(ref,details?.config,undefined,crew));
 }catch(error){notify(error.message);}
}
function prototypeHistory(entry){
 if(!isPrototypeTrial(entry.contract))return '';
 if(entry.resolution)return entry.resolution.prototypeDisposition?'<p>'+esc(entry.resolution.prototypeDisposition)+'</p>':'';
 const loan=prototypeLoan(entry);
 if(!loan)return '';
 return '<p>Employer loan · '+esc(loan.unit)+' <button type="button" data-action="assign-prototype">Choose prototype record sheet</button></p>';
}
function signContract() {
 if(activeContract()){notify('Resolve the active contract before signing another.');return;}
 if(!state.contract.name?.trim()||!state.contract.employer?.trim()){
   notify('Enter a contract name and employer before signing.');return;
 }
 const budget=currentNegotiation();
 if(budget&&!budget.valid){notify('Adjust the negotiation steps before signing.');return;}
 const contract=applyNegotiatedTerms(state.contract,state.draft);
 if(chainFields.slice(0,3).some(key=>contract[key])&&!contractChain(contract)){notify('Enter a chain name and a chapter within the total before signing.');return;}
 if(!contract.scale?.trim())contract.scale=String(companyFinances(state).scale);
 const offerId=state.draft?.id;
 const key=contractKey(contract);
 if(offerId ? state.history.some(entry=>entry.offerId===offerId) : state.history.at(-1)?.key===key){
   notify('This contract is already in MSRB History.');return;
 }
 if(contract.chainId&&state.history.some(entry=>entry.contract.chainId===contract.chainId&&Number(entry.contract.chainPart)===Number(contract.chainPart))){
   notify('A branch for this chapter is already signed.');return;
 }
 if(isPrototypeTrial(contract)&&state.roster.length>=1000){notify('Leave one unit roster slot open for the prototype loan.');return;}
 if(!confirm('Sign this contract and add its terms to MSRB History?'))return;
 const signedAt=new Date().toISOString();
 const agreement={...state.employment,employer:contract.employer,unit:state.force.name||state.employment.unit||'',
  assignment:contract.action||'',location:contract.location||'',transport:contract.transport||'',pay:contract.baseSP||'',
  support:[contract.supportMode,contract.support&&contract.support+'%'].filter(Boolean).join(' '),
  salvage:[contract.salvageMode,contract.salvage&&contract.salvage+'%'].filter(Boolean).join(' '),command:contract.command||''};
 state.contract=contract;
 if(isPrototypeTrial(contract))state.roster.push({id:crypto.randomUUID(),unit:prototypeLoanName(contract),prototypeLoan:signedAt});
 state.history.push({signedAt,campaignDate:campaignMonthDate(state.campaignStart,state.month-1)||undefined,startMonth:state.month,offerId,key,contract:{...contract},agreement,company:state.force.name||'',reputationUsed:budget?.used||0,
  exchanges:budget?.credits||0,steps:state.draft?{...state.draft.steps}:undefined,
  offeredSteps:state.draft?{...state.draft.base}:undefined,objectives:MissionObjectives.generate(contract)});
 active='history';save();render();
 const entry=state.history.at(-1);
 Infrastructure.auto(entry);
 entry.objectives=MissionObjectives.withInfrastructure(entry.objectives,Infrastructure.installationsFor(entry));
 BattlefieldSupport.bindContract(entry);
 BattlefieldSupport.applyInfrastructureSchedule(entry);
 render();
 notify('Contract signed and added to MSRB History.');
}
function missionGoal(entry,goal,tier,options,slot=0){
 const label=tier==='primary'?'Primary objective':'Optional secondary objective '+(slot+1);
 const parameters=goal?.parameters||{};
 const id=goal?.id||'';
 const fixed=Boolean(ContractBoard.militiaPlan(entry.contract))&&(tier==='primary'||id==='militia-survival');
 const choice=entry.resolution||fixed?'':'<label>Choose '+label.toLowerCase()+'<select data-mission-choice="'+tier+'" data-objective-slot="'+slot+'">'+
  (tier==='secondary'?'<option value="">None</option>':'')+
  options.map(item=>'<option value="'+esc(item.id)+'"'+(id===item.id?' selected':'')+'>'+esc(item.category+' · '+item.title)+'</option>').join('')+'</select></label>';
 if(!goal)return '<section><h4>'+label+'</h4>'+choice+'</section>';
 const target=goal.title+' '+goal.condition+' '+(parameters['Target type']||'');
 const kind=/\b(?:ecm|radar|active probe)\b/i.test(target)?'Target Installations':/bridge|crossing/i.test(target)?'Target Bridges':/buildings?|installation|industrial facility/i.test(target)?'Target Buildings':'';
 const named=BattlefieldSupport.objectiveCards().filter(card=>target.toLowerCase().includes(card.name.replace(/^Objective: /,'').toLowerCase()));
 const referenceCards=named.length?named:kind?BattlefieldSupport.objectiveCards(kind):[];
 const refs=referenceCards.length?'<details><summary>Objective cards</summary><div class="actions">'+referenceCards.map(card=>
  '<button type="button" data-bsp-card="'+esc(card.id)+'">'+esc(card.name)+'</button>').join('')+'</div></details>':'';
 const editor=entry.resolution||fixed?'':'<form data-mission-goal="'+tier+'" data-objective-slot="'+slot+'"><div class="fields">'+
  '<label>Completion condition<textarea name="condition" maxlength="1500" required>'+esc(goal.condition)+'</textarea></label>'+
  '<label>Status<select name="status">'+MissionObjectives.statuses.map(value=>'<option'+(value===goal.status?' selected':'')+'>'+value+'</option>').join('')+'</select></label></div>'+
  '<details><summary>Parameters and rewards</summary><div class="fields">'+MissionObjectives.fields.map(([name,hint,values])=>{
   const value=parameters[name]||'';
   const input=values?'<select name="'+esc(name)+'"><option value="">Unspecified</option>'+[...new Set([...(value?[value]:[]),...values])].map(option=>
    '<option'+(value===option?' selected':'')+'>'+esc(option)+'</option>').join('')+'</select>':
    '<input name="'+esc(name)+'" maxlength="180" value="'+esc(value)+'" placeholder="'+esc(hint)+'">';
   return '<label>'+esc(name)+input+'</label>';
  }).join('')+'</div><label>Notes or reward details<textarea name="notes" maxlength="1200">'+esc(goal.notes)+'</textarea></label></details>'+
  '<button type="submit">Save '+tier+' objective</button></form>';
 const summary=Object.entries(parameters).map(([name,value])=>'<li>'+esc(name)+' · '+esc(value)+'</li>').join('');
 return '<section class="row"><h4>'+label+' · '+esc(goal.title)+'</h4><p>'+esc(goal.condition)+' · '+esc(goal.status)+'</p>'+
  (summary?'<ul>'+summary+'</ul>':'')+(goal.notes?'<p>'+esc(goal.notes)+'</p>':'')+refs+choice+editor+'</section>';
}
function renderMissionObjectives(entry){
 const mission=entry.objectives;
 if(!mission)return entry===activeContract()?'<button type="button" data-action="generate-objectives">Generate mission objectives</button>':'';
 const allPrimary=mission.primary.id==='briefing'?[mission.primary,...MissionObjectives.primary]:MissionObjectives.primary;
 const modifier=MissionObjectives.modifiers.find(([name])=>name===mission.modifier);
 const options=MissionObjectives.candidates(mission.primary);
 const used=new Set(mission.secondaries.map(goal=>goal.id));
 const goals=[mission.primary,...mission.secondaries];
 const achieved=goals.filter(goal=>goal.status==='Achieved').length;
 return '<details open><summary>Mission objectives · '+(achieved===goals.length?'All objectives achieved':achieved+' / '+goals.length+' achieved')+'</summary>'+
  missionGoal(entry,mission.primary,'primary',allPrimary)+
  mission.secondaries.map((goal,slot)=>missionGoal(entry,goal,'secondary',(/^(?:twist-|air-)/.test(goal.id)?[goal,...options.filter(option=>!used.has(option.id))]:options.filter(option=>option.id===goal.id||!used.has(option.id))),slot)).join('')+
  (!entry.resolution&&mission.secondaries.length<5&&options.some(option=>!used.has(option.id))?
   '<button type="button" data-action="add-secondary">Add secondary objective</button>':'')+
  (entry.resolution?'':'<label>Mission modifier<select data-mission-modifier><option value="">None</option>'+
   MissionObjectives.modifiers.map(([name])=>'<option'+(name===mission.modifier?' selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>')+
  (modifier?'<p>'+esc(modifier.join(' · '))+'</p>':'')+'</details>';
}
function renderMissionTwist(entry){
 const active=entry===activeContract();
 if(!entry.twist&&!active)return '';
 const data=entry.twist?MissionObjectives.twistDetails(entry.twist):null;
 const index=state.history.indexOf(entry);
 const quality=MissionObjectives.quality(entry.intelligenceQuality);
 const controls=active?'<label>Employer intelligence<select data-mission-intelligence>'+
  Object.entries(MissionObjectives.intelligenceQuality).map(([name,chance])=>
   '<option value="'+esc(name)+'"'+(name===quality?' selected':'')+'>'+esc(name)+' · '+Math.round(chance*100)+'% intelligence complication</option>').join('')+'</select></label>'+
  '<button type="button" data-action="roll-mission-twist">'+(data?'Reroll mission twist':'Generate mission twist')+'</button>':'';
 const revealed=data?.events.filter(event=>event.revealed)||[];
 const player=revealed.length?'<section><h4>Revealed mission events</h4>'+revealed.map(event=>
  '<p><strong>'+esc(event.title)+'</strong> · '+esc(event.playerRevealText)+'</p>').join('')+'</section>':'';
 const plans=data?'<h4>'+esc(data.title)+'</h4><p>Intelligence at time of roll · '+esc(entry.twist.quality)+'</p>'+
  data.events.map(event=>{
   const bonus=active&&event.revealed&&event.createsSecondaryObjective&&entry.objectives&&entry.objectives.secondaries.length<5&&
    !entry.objectives.secondaries.some(goal=>goal.id==='twist-'+event.id);
   const follow=event.revealed&&event.followUpContract&&entry.resolution;
   const choices=event.revealed&&event.choices?'<ul>'+event.choices.map(([label,consequence])=>
    '<li><strong>'+esc(label)+'</strong> · '+esc(consequence)+'</li>').join('')+'</ul>':'';
   const record=active&&choices?'<form data-dilemma-decision="'+esc(event.id)+'"><label>Company decision<select name="choice" required>'+
    '<option value="">Choose a response</option>'+event.choices.map(([label])=>'<option'+(label===event.decision?.choice?' selected':'')+'>'+esc(label)+'</option>').join('')+
    '</select></label><label>Campaign consequences<textarea name="notes" maxlength="1200">'+esc(event.decision?.notes||'')+
    '</textarea></label><button type="submit">Record decision</button></form>':
    event.decision?'<p><strong>Company decision</strong> · '+esc(event.decision.choice)+(event.decision.notes?' · '+esc(event.decision.notes):'')+'</p>':'';
   return '<section class="row"><h5>'+esc(event.id+' · '+event.title)+'</h5>'+
    '<p>'+esc(event.polarity+' · '+event.severity)+'</p><p>'+esc(event.playerRevealText)+'</p>'+
    '<p><strong>Suggested reveal condition</strong> · '+esc(event.trigger)+' · '+esc(event.condition)+'</p>'+
    '<p><strong>GM preparation</strong> · '+esc(event.gmInstructions)+'</p>'+choices+record+
    (active&&!event.revealed?'<button type="button" data-action="reveal-twist" data-twist-id="'+esc(event.id)+'">Reveal to players</button>':'')+
    (bonus?'<button type="button" data-action="twist-bonus" data-twist-id="'+esc(event.id)+'">Add as optional objective</button>':'')+
    (follow?'<p><strong>Follow-up lead</strong> · '+esc(event.followUpContract.name)+'</p>'+
     '<button type="button" data-action="twist-follow-up" data-index="'+index+'" data-twist-id="'+esc(event.id)+'">Draft follow-up contract</button>':'')+'</section>';
  }).join(''):'';
 return player+'<details id="mission-twist-'+index+'"><summary>Mission twist · GM view</summary>'+controls+plans+'</details>';
}
function focusMissionTwist(entry){
 const section=$('#mission-twist-'+state.history.indexOf(entry));
 if(section){section.open=true;section.querySelector('summary').focus();}
}
function campaignDateText(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return '';
 const date=new Date(value+'T00:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value?value:'';
}
function campaignMonthDate(start,offset){
 if(!campaignDateText(start)||!Number.isSafeInteger(offset))return '';
 const date=new Date(start+'T00:00:00Z'),day=date.getUTCDate();
 date.setUTCDate(1);date.setUTCMonth(date.getUTCMonth()+offset+1);date.setUTCDate(0);
 date.setUTCDate(Math.min(day,date.getUTCDate()));
 return Number.isFinite(date.getTime())?campaignDateText(date.toISOString().slice(0,10)):'';
}
function inferredCampaignStart(company){
 const rows=[...company.ledger.map(row=>({date:row.date,month:Number(row.month)})),
  ...company.history.map(row=>({date:row.campaignDate||row.signedAt?.slice(0,10),month:row.startMonth}))];
 return rows.filter(row=>campaignDateText(row.date)&&Number(row.date.slice(0,4))>=2500&&Number.isSafeInteger(row.month)&&row.month>0)
  .sort((first,second)=>first.month-second.month||first.date.localeCompare(second.date))
  .map(row=>campaignMonthDate(row.date,1-row.month)).find(Boolean)||'';
}
function printCampaignDate(entry){
 const date=entry.campaignDate||campaignMonthDate(state.campaignStart,(entry.startMonth||1)-1);
 return date?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
  .format(new Date(date+'T00:00:00Z')):'';
}
function signedBriefing(contract){
 const original=contract.brief||'';
 const lines=original.split(/\r?\n/);
 const generated=['Employer:','Route:','Terrain:','Primary objective:','Base pay:','Projected base-pay net:']
  .every(prefix=>lines.some(line=>line.startsWith(prefix)));
 if(!generated)return {brief:original,planning:contract.planning};
 const administrative=/^(?:Employer|Route|Contract|Base pay|Maintenance|Travel cost|Support|Salvage|Command|Projected base-pay net):/;
 return {brief:lines.filter(line=>!administrative.test(line)).join('\n').trim(),
  planning:contract.planning||lines.filter(line=>/^(?:Route|Maintenance|Travel cost):/.test(line)).join('\n')};
}
function signedContractPrint(entry){
 const brief=signedBriefing(entry.contract);
 const contract=entry.contract;
 const group=(title,content,css='')=>content?'<section'+(css?' class="'+css+'"':'')+'><h2>'+title+'</h2>'+content+'</section>':'';
 const terms=(values,keys,excluded)=>{
  const entries=keys.filter(([key])=>!excluded.includes(key)&&values[key]!=null&&String(values[key]).trim());
  return entries.length?'<dl>'+entries.map(([key,label])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(values[key])+'</dd></div>').join('')+'</dl>':'';
 };
 const block=text=>text?'<p class="written">'+esc(text)+'</p>':'';
 const objective=(goal,label)=>'<article><h3>'+label+' · '+esc(goal.title)+'</h3>'+block(goal.condition)+
  '<p>Status: '+esc(goal.status)+'</p>'+Object.entries(goal.parameters||{}).map(([key,value])=>
   '<p><strong>'+esc(key)+'</strong> · '+esc(value)+'</p>').join('')+block(goal.notes)+'</article>';
 const mission=entry.objectives;
 const modifier=MissionObjectives.modifiers.find(([name])=>name===mission?.modifier);
 const objectives=mission?objective(mission.primary,'Primary')+mission.secondaries.map((goal,index)=>
  objective(goal,'Secondary '+(index+1))).join('')+(modifier?block('Mission modifier: '+modifier.join(' · ')):''):'';
 const twist=entry.twist?MissionObjectives.twistDetails(entry.twist):null;
 const gm=twist?'<section id="gm-twist" hidden><h2>GM mission twist</h2><p><strong>'+esc(twist.title)+'</strong></p>'+
  '<p>Employer intelligence · '+esc(entry.twist.quality)+'</p>'+twist.events.map(event=>'<article><h3>'+esc(event.id+' · '+event.title)+'</h3>'+
   block(event.playerRevealText)+'<p><strong>Reveal condition</strong> · '+esc(event.trigger)+' · '+esc(event.condition)+'</p>'+
   block(event.gmInstructions)+(event.followUpContract?block('Follow-up lead: '+event.followUpContract.name+' · '+event.followUpContract.objective):'')+
   (event.decision?block('Recorded decision: '+event.decision.choice+(event.decision.notes?' · '+event.decision.notes:'')):'')+'</article>').join('')+'</section>':'';
 const agreement=entry.agreement||{};
 const normalize=value=>String(value??'').toLowerCase().replace(/[%\s]+/g,'');
 const duplicates={employer:contract.employer,unit:entry.company||agreement.unit,assignment:contract.action,location:contract.location,
  transport:contract.transport,support:[contract.supportMode,contract.support].filter(Boolean).join(' '),
  salvage:[contract.salvageMode,contract.salvage].filter(Boolean).join(' '),command:contract.command};
 const repeated=Object.keys(duplicates).filter(key=>normalize(agreement[key])===normalize(duplicates[key]));
 if(contract.baseSP!=null&&String(contract.baseSP).trim())repeated.push('pay');
 const resolution=entry.resolution;
 const scale=contract.scale||entry.supportPlan?.months?.[1]?.scale||'Unspecified';
 return '<!doctype html><html lang="en"><meta charset="utf-8"><title>'+esc(contract.name)+' · Signed contract</title><style>'+
  '@page{size:portrait;margin:12mm}body{margin:0;background:white;color:black;font:10pt/1.3 system-ui,sans-serif}'+
  'main,.print-controls{max-width:185mm;margin:0 auto}main{padding:2mm}h1{font-size:22pt;margin:0 0 2mm}h2{font-size:14pt;border-bottom:1px solid #777;margin:3.5mm 0 1.6mm;break-after:avoid}h3{font-size:11pt;break-after:avoid}p{margin:1.3mm 0}'+
  'dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.75mm 4mm;margin:0}dl div{padding:.4mm 0;break-inside:avoid}dt,dd{display:inline}dt{font-weight:700;margin-right:.5em}dd{margin:0;white-space:pre-wrap}.agreement{break-inside:avoid}.objectives{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:6mm}.objectives>h2,.objectives>.written{grid-column:1/-1}.objectives article{break-inside:avoid}.objectives h3{margin:1mm 0}article{margin:2mm 0 3mm}.written{white-space:pre-wrap;overflow-wrap:anywhere}'+
  '.print-controls{display:flex;gap:1rem;align-items:center;padding:1rem 0}.print-controls button{padding:.45rem .75rem}[hidden]{display:none!important}@media print{.print-controls{display:none}main{padding:0}}@media screen and (max-width:650px){main,.print-controls{padding:1rem}dl,.objectives{grid-template-columns:1fr}}'+
  '</style><body><div class="print-controls"><button type="button" id="print-contract">Print contract</button>'+
  (twist?'<label><input type="checkbox" id="include-mission-twist"> Include GM twist and reveal condition</label>':'')+'</div><main>'+
  '<h1>'+esc(contract.name)+'</h1><p><strong>Contract scale '+esc(scale)+'</strong> · Signed contract'+
  '</p><p><strong>Campaign date</strong> · '+esc(printCampaignDate(entry)||'Not set')+'</p>'+
  '<p>'+esc(entry.company||agreement.unit||'')+(entry.startMonth?' · Start month '+esc(entry.startMonth):'')+'</p>'+
  group('Signed terms',terms(contract,fields.contract,['name','scale','brief','planning','starting','reputation','prototypeTransfer','prototypePlatform','militiaUnits','militiaShare','militiaMinimum','infrastructureTracks','infrastructureTransit',...chainFields]))+
  group('Contract chain',block(chainTitle(contract))+block(contract.chainCarryover))+
  group('Mission briefing',block(brief.brief))+group('Prototype loan',block(prototypeLoan(entry)?.unit))+
  group('Training detachment',block(ContractBoard.militiaPlan(contract)?.units.join(', ')))+
  group('Installations and garrisons',block(Infrastructure.briefing(entry)))+
  group('Mission objectives',objectives,'objectives')+
  group('Mission planning',block(brief.planning))+
  group('Employment agreement',terms(agreement,fields.employment,repeated),'agreement')+
  (resolution?group('Recorded resolution',block(resolution.outcome+(resolution.month?' · Month '+resolution.month:'')+
    ' · Settlement '+fmt.format(resolution.paid)+' SP · Scrap proceeds '+fmt.format(resolution.scrap)+' SP · Reputation '+fmt.format(resolution.rep)) +block(resolution.notes)+block(defenseEffects(resolution))+block(resolution.prototypeDisposition)+block(Number.isInteger(resolution.militiaSurvivors)?'Trainee survivors: '+resolution.militiaSurvivors:'')):'')+
  gm+'</main></body></html>';
}
function openSignedContractPrint(entry){
 if(!entry)return;
 const preview=window.open('','_blank');
 if(!preview){notify('Allow pop-ups to open the signed contract preview.');return;}
 preview.document.open();
 preview.document.write(signedContractPrint(entry));
 preview.document.close();
 preview.document.querySelector('#print-contract').addEventListener('click',()=>preview.print());
 preview.document.querySelector('#include-mission-twist')?.addEventListener('change',event=>{
  preview.document.querySelector('#gm-twist').hidden=!event.target.checked;
 });
 preview.opener=null;
}
function renderHistory() {
 const money=(v,suffix)=>v==null||v===''?'':fmt.format(numeric(v))+suffix;
 const list=state.history.slice().reverse().map(entry=>{
   const c=entry.contract;
   const facts=[['Location',c.location],['Parent faction',c.parentFaction],['OPFOR faction',c.opforFaction],['Assignment',c.action],['Term',money(c.months,' months')],
    ['Base pay',money(c.baseSP,' SP/month')],['Support',[c.supportMode,money(c.support,'%')].filter(Boolean).join(' ')],
    ['Transportation',money(c.transport,'%')],['Salvage',[c.salvageMode,money(c.salvage,'%')].filter(Boolean).join(' ')],
    ['Command',c.command],['Reputation steps',String(entry.reputationUsed)],['Concession credits',String(entry.exchanges)]];
   return '<article class="sheet"><div class="section-head"><div><h3>'+esc(c.name)+'</h3><p>'+esc(c.employer)+(entry.company?' · '+esc(entry.company):'')+'</p></div>'+
    '<div class="actions">'+(entry.signedAt?'<time datetime="'+esc(entry.signedAt)+'">'+new Date(entry.signedAt).toLocaleDateString()+'</time>':'')+
    '<button type="button" data-action="print-contract" data-index="'+state.history.indexOf(entry)+'">Print contract</button></div></div><dl class="history-facts">'+
    facts.filter(([,v])=>v).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'+
    (entry.resolution?'<p>'+esc(entry.resolution.outcome)+(entry.resolution.month?' · Month '+entry.resolution.month:'')+' · Settlement '+fmt.format(entry.resolution.paid)+' SP · Scrap proceeds '+fmt.format(entry.resolution.scrap)+' SP · Reputation '+fmt.format(entry.resolution.rep)+'</p><p>'+esc(entry.resolution.notes)+'</p>':'')+
    prototypeHistory(entry)+militiaHistory(entry)+
    (entry.training?.length?'<details><summary>Personnel training</summary><ul>'+entry.training.map(row=>'<li>'+esc(row.name)+' · '+(row.ability?esc(row.ability):esc(row.skill)+' '+row.before+' → '+row.after)+' · '+fmt.format(row.cost)+' SP</li>').join('')+'</ul></details>':'')+
    chainHistory(entry)+Infrastructure.renderSites(entry)+renderMissionObjectives(entry)+renderMissionTwist(entry)+(c.brief?'<details><summary>Original mission briefing</summary><pre>'+esc(c.brief)+'</pre></details>':'')+
    (c.planning?'<details><summary>Mission planning</summary><pre>'+esc(c.planning)+'</pre></details>':'')+'</article>';
 }).join('');
 return '<section class="sheet"><h2>MSRB History</h2><p>'+(state.history.length===1?'1 signed contract':state.history.length+' signed contracts')+'</p></section>'+
  campaignTimePanel()+spActivityLog()+(list||'<p>Sign a contract from the Contract sheet to start the company’s history.</p>');
}

const spEvents={gain:'SP gain',spend:'SP expense',travel:'Off-contract travel'};
const outcomes=['Completed','Failed','Terminated'];
function cleanResolution(value,allowUnknownMonth=false) {
 const month=Number.isSafeInteger(value?.month)&&value.month>0?value.month:undefined;
 if(!outcomes.includes(value?.outcome)||(!month&&!allowUnknownMonth))return undefined;
 return {outcome:value.outcome,month,paid:Math.max(0,numeric(value.paid)),
  scrap:Math.max(0,numeric(value.scrap)),rep:numeric(value.rep),notes:String(value.notes??'').slice(0,12000),
  airDefenseOutcome:Object.hasOwn(defenseOutcomes,value.airDefenseOutcome)?value.airDefenseOutcome:undefined,
  radarDisabled:value.radarDisabled===true||value.radarDisabled==='on'?true:undefined,
  airDefenseNotes:typeof value.airDefenseNotes==='string'?value.airDefenseNotes.trim().slice(0,1200):undefined,
  militiaSurvivors:Number.isInteger(value.militiaSurvivors)&&value.militiaSurvivors>=0&&value.militiaSurvivors<=ContractBoard.militiaUnitLimit(100)?value.militiaSurvivors:undefined,
  prototypeDisposition:typeof value.prototypeDisposition==='string'?value.prototypeDisposition.slice(0,300):undefined};
}
function spActivityLog(){
 const rows=state.ledger.filter(row=>Object.hasOwn(spEvents,row.kind)).reverse();
 if(!rows.length)return '';
 return '<details class="sheet"><summary>SP activity ('+rows.length+')</summary><ul>'+rows.map(row=>{
  const change=numeric(row.paid)+numeric(row.cover)-numeric(row.cost);
  return '<li>'+esc(row.date||'')+' · Month '+esc(row.month)+' · '+esc(row.event)+' · '+(change>0?'+':'')+fmt.format(change)+' SP'+
   (row.notes?' · '+esc(row.notes):'')+'</li>';
 }).join('')+'</ul></details>';
}
function spTransactionForm(onContract){
 return '<details><summary>Record SP gain or expense</summary><form id="spTransactionForm">'+
  '<div class="fields"><label>Transaction<select name="kind"><option value="gain">SP gain</option><option value="spend">SP expense</option>'+
  (onContract?'':'<option value="travel">Off-contract travel</option>')+'</select></label>'+
  '<label>Amount (SP)<input type="number" name="amount" min="1" step="1" max="'+Number.MAX_SAFE_INTEGER+'" required></label>'+
  '<label>Notes<input name="notes" maxlength="12000" placeholder="Mech trade, travel destination, or other event"></label></div>'+
  '<div class="actions"><button type="submit">Record transaction</button></div><p role="status"></p></form></details>';
}
function spTransaction(form){
 const {kind,amount,notes}=Object.fromEntries(form);
 const value=Number(amount);
 if(!Object.hasOwn(spEvents,kind)||!Number.isSafeInteger(value)||value<1||kind==='travel'&&activeContract())return null;
 return {kind,date:localDate(),month:String(state.month),event:spEvents[kind],notes:String(notes??'').trim().slice(0,12000),
  [kind==='gain'?'paid':'cost']:String(value)};
}
function monthlyTransaction(month,entry,forceScale) {
 const scale=Math.max(1,Math.floor(numeric(forceScale)||numeric(entry?.contract.scale)||1));
 const paid=entry?numeric(entry.contract.baseSP||entry.agreement.pay):0;
 return {date:localDate(),month:String(month),event:entry?'On contract · '+entry.contract.name:'Between contracts',
  cost:String(500*scale),paid:String(Math.max(0,paid))};
}
function campaignTimePanel() {
 const entry=activeContract();
 const row=monthlyTransaction(state.month,entry,state.force.scale);
 const term=entry?numeric(entry.contract.months):0;
 return '<section class="sheet"><div class="section-head"><h2>Campaign month '+state.month+'</h2><div class="actions"><button data-action="advance-month">Advance one month</button>'+
  (entry?'<button type="button" data-action="print-contract" data-index="'+state.history.indexOf(entry)+'">Print contract</button><button data-action="resolve-contract">Resolve contract</button>':'')+'</div></div><p>'+
  (entry?'On contract · '+esc(entry.contract.name)+' · '+Math.max(0,state.month-entry.startMonth)+(term?' of '+term:'')+' months recorded':'Between contracts')+
  '</p><label>In-universe campaign start <input type="date" id="campaign-start-date" value="'+esc(state.campaignStart)+'"></label>'+
  '<p>Campaign date · '+esc(campaignMonthDate(state.campaignStart,state.month-1)||'Set a start date to date your contracts.')+'</p>'+
  '<p>Next ledger entry: '+fmt.format(numeric(row.cost))+' SP upkeep'+(entry?' · '+fmt.format(numeric(row.paid))+' SP contract pay':'')+'.</p>'+spTransactionForm(Boolean(entry))+'</section>';
}
function advanceMonth() {
 if(state.ledger.length>=1000){notify('The ledger has reached 1,000 rows.');return;}
 const row=monthlyTransaction(state.month,activeContract(),state.force.scale);
 if(!confirm('Record month '+state.month+' with '+fmt.format(numeric(row.cost))+' SP upkeep and '+fmt.format(numeric(row.paid))+' SP pay?'))return;
 state.ledger.push(row);
 state.month++;
 save();render();BattlefieldSupport.campaignMonth(activeContract());notify('Month '+row.month+' recorded in the warchest ledger.');
}
function skillTrainingCost(skill,rating,participated){
 const current=Number(rating);
 if(!Number.isInteger(current)||current<2||current>8||!['gunnery','piloting'].includes(skill))return null;
 const base=(skill==='gunnery'?100:50)*2**Math.max(0,5-current);
 return base*(participated?1:3);
}
function pilotUnit(pilot){return state.roster.find(unit=>unit.pilotId===pilot.id);}
function renderFinalization(entry){
 const deployed=new Set(BattlefieldSupport.participation(entry));
 const list=$('#contractTraining');
 list.replaceChildren();
 for(const pilot of state.pilots){
  const group=document.createElement('section');
  group.className='spa-training';
  const label=document.createElement('label');
  label.textContent=(pilot.name||'Unnamed pilot')+(deployed.has(pilot.id)?' · Deployed':' · Not deployed');
  const options=document.createElement('select');
  options.name='training-'+pilot.id;
  options.add(new Option('No advancement',''));
  for(const skill of ['gunnery','piloting']){
   const price=skillTrainingCost(skill,pilot[skill],deployed.has(pilot.id));
   if(price!==null)options.add(new Option((skill==='gunnery'?'Gunnery':'Piloting')+' '+pilot[skill]+' → '+(Number(pilot[skill])-1)+' · '+fmt.format(price)+' SP',skill));
  }
  const available=deployed.has(pilot.id)?SpecialPilotAbilities.choices(pilot,pilotUnit(pilot),state.spaRules):[];
  for(const choice of available){
   const suffix=choice.ability.id==='lucky'?' · '+choice.rank+' uses':'';
   options.add(new Option(choice.ability.name+suffix+' · '+fmt.format(choice.points*200)+' SP',choice.key));
  }
  label.append(options);group.append(label);
  const details=document.createElement('div');
  group.append(details);
  function showChoice(){
   details.replaceChildren();
   const choice=available.find(item=>item.key===options.value);
   if(!choice)return;
   const note=document.createElement('p');
   note.textContent=choice.ability.summary+' · Campaign Operations p. '+choice.ability.page;
   details.append(note);
   const specialization=SpecialPilotAbilities.specializations[choice.ability.id];
   if(specialization){
    const select=choice.ability.id==='range-master';
    const input=document.createElement(select?'select':'input');
    input.name='specialization-'+pilot.id;
    input.required=true;
    if(select){
     input.add(new Option('Choose a range band',''));
     for(const range of ['Medium','Long','Extreme'])input.add(new Option(range,range));
    }else input.maxLength=100;
    const field=document.createElement('label');
    field.textContent=specialization;field.append(input);details.append(field);
   }
   if(!state.spaRules.full){
    const field=document.createElement('label');
    field.className='inline-check';
    const confirm=document.createElement('input');
    confirm.type='checkbox';confirm.name='spa-card-'+pilot.id;confirm.required=true;
    field.append(confirm,'Listed on an eligible MechWarrior card');details.append(field);
   }
  }
  options.addEventListener('change',showChoice);
  list.append(group);
 }
 if(!state.pilots.length)list.textContent='Add pilots on the Force sheet to train them after a future contract.';
 $('#trainingTotal').textContent='Training total: 0 SP';
 $('#resolutionError').textContent='';
}
function chosenTraining(entry,data){
 const deployed=new Set(BattlefieldSupport.participation(entry));
 return state.pilots.flatMap(pilot=>{
  const skill=data.get('training-'+pilot.id);
  const participated=deployed.has(pilot.id);
  if(typeof skill==='string'&&skill.startsWith('spa:')){
   const choice=participated&&SpecialPilotAbilities.choices(pilot,pilotUnit(pilot),state.spaRules).find(item=>item.key===skill);
   if(!choice)return [{error:'An ability is no longer available for '+(pilot.name||'this pilot')+'.'}];
   const specialization=String(data.get('specialization-'+pilot.id)||'').trim().slice(0,100);
   let error;
   if(SpecialPilotAbilities.specializations[choice.ability.id]&&!specialization)error='Choose a specialization for '+choice.ability.name+'.';
   if(choice.ability.id==='range-master'&&!['Medium','Long','Extreme'].includes(specialization))error='Choose a supported Range Master band.';
   if(!state.spaRules.full&&!data.has('spa-card-'+pilot.id))error='Confirm that '+choice.ability.name+' is on an eligible card.';
   return [{pilot,choice,specialization,cost:choice.points*200,deployed:true,error}];
  }
  const cost=skillTrainingCost(skill,pilot[skill],participated);
  return cost===null?[]:[{pilot,skill,cost,deployed:participated}];
 });
}
function updateTrainingTotal(event){
 const entries=resolvingContract?chosenTraining(resolvingContract,new FormData(event.currentTarget)):[];
 $('#trainingTotal').textContent='Training total: '+fmt.format(entries.reduce((total,row)=>total+(row.cost||0),0))+' SP';
}
let resolvingContract;
function betrayalAccepted(entry){
 return entry.twist?.decisions?.T141?.choice==='Accept the buyout';
}
function chainBonusAmount(contract){
 const chain=contractChain(contract);
 return contract.chainId&&chain&&chain.total>2?250*Math.max(1,Math.floor(numeric(contract.scale)))*(chain.total-2):0;
}
function completionBonus(entry){
 const {contract}=entry,chain=contractChain(contract);
 if(!contract.chainId||!chain||chain.part!==chain.total||betrayalAccepted(entry))return 0;
 for(let part=1;part<chain.total;part++){
  if(!state.history.some(prior=>prior.contract.chainId===contract.chainId&&Number(prior.contract.chainPart)===part&&prior.resolution&&!betrayalAccepted(prior)))return 0;
 }
 return chainBonusAmount(contract);
}
function openResolution() {
 resolvingContract=activeContract();
 if(!resolvingContract)return;
 const dialog=$('#resolveContract');
 const form=dialog.querySelector('form[data-resolution]');
 form.reset();
 form.querySelector('#air-defense-settlement').open=Boolean(ContractBoard.airOperation(resolvingContract.contract.action));
 const status=resolvingContract.objectives?.primary.status;
 if(status==='Failed')form.elements.outcome.value='Failed';
 const buyout=betrayalAccepted(resolvingContract),bonus=completionBonus(resolvingContract);
 if(buyout)form.elements.outcome.value='Terminated';
 const loan=prototypeLoan(resolvingContract);
 const militia=ContractBoard.militiaPlan(resolvingContract.contract);
 const survivors=form.elements.militiaSurvivors;
 form.querySelector('#militia-settlement').hidden=!militia;
 survivors.disabled=!militia;
 survivors.required=Boolean(militia);
 if(militia)survivors.max=militia.units.length;
 form.querySelector('#prototype-settlement').hidden=!loan;
 form.querySelector('#prototype-transfer-option').hidden=resolvingContract.contract.prototypeTransfer!=='eligible';
 dialog.querySelector('[data-contract-name]').textContent=resolvingContract.contract.name+' · Month '+state.month+
  (buyout?' · Buyout settlement and −2 reputation':bonus?' · Completion bonus '+fmt.format(bonus)+' SP on success':'');
 renderFinalization(resolvingContract);
 dialog.showModal();
}
function resolveContract(event) {
 event.preventDefault();
 const entry=resolvingContract;
 if(!entry||entry!==activeContract()){$('#resolveContract').close();notify('The active contract changed.');return;}
 if(state.ledger.length>=1000){notify('The ledger has reached 1,000 rows.');$('#resolveContract').close();return;}
 const form=new FormData(event.target);
 const buyout=betrayalAccepted(entry);
 const result=cleanResolution({...Object.fromEntries(form),...(buyout?{outcome:'Terminated'}:{}),month:state.month});
 if(!result)return;
 const loan=prototypeLoan(entry);
 const militia=ContractBoard.militiaPlan(entry.contract);
 if(militia){
  const count=form.get('militiaSurvivors'),survivors=Number(count);
  if(!count||!Number.isInteger(survivors)||survivors<0||survivors>militia.units.length){$('#resolutionError').textContent='Enter the number of trainee pilots who survived.';return;}
  if(result.outcome==='Completed'&&survivors<militia.minimum){$('#resolutionError').textContent='Too few trainee pilots survived to complete the primary objective.';return;}
  result.militiaSurvivors=survivors;
 }
 const retain=Boolean(loan&&form.get('retainPrototype'));
 if(loan&&result.outcome==='Completed'&&!form.get('prototypeSurvived')){
  $('#resolutionError').textContent='Confirm the prototype survived and extracted, or record the contract as failed or terminated.';return;
 }
 if(retain&&(result.outcome!=='Completed'||entry.contract.prototypeTransfer!=='eligible')){
  $('#resolutionError').textContent='Prototype transfer requires a completed trial and eligible signed terms.';return;
 }
 if(retain&&!loan.sheet&&(!loan.unit?.trim()||loan.unit===prototypeLoanName(entry.contract))){
  $('#resolutionError').textContent='Choose a prototype record sheet or enter the variant on the unit roster before transferring ownership.';return;
 }
 const bonus=result.outcome==='Completed'?completionBonus(entry):0;
 const buyoutSP=buyout?2*Math.max(0,numeric(entry.contract.baseSP)):0;
 const recruit=result.outcome==='Completed'&&entry.contract.chainReward==='pilot';
 if(recruit&&state.pilots.length>=1000){$('#resolutionError').textContent='The pilot roster needs one free slot for the contract reward.';return;}
 const training=chosenTraining(entry,form);
 const invalid=training.find(row=>row.error);
 if(invalid){$('#resolutionError').textContent=invalid.error;return;}
 const trainingCost=training.reduce((total,row)=>total+row.cost,0);
 if(trainingCost>0&&trainingCost>companyFinances(state).currentSP+result.paid+result.scrap+bonus+buyoutSP){$('#resolutionError').textContent='Insufficient Warchest SP for training after settlement.';return;}
 const requiredRows=1+Number(trainingCost>0)+Number(bonus>0||buyout);
 if(state.ledger.length+requiredRows>1000){$('#resolutionError').textContent='The ledger needs '+requiredRows+' free rows for this settlement.';return;}
 entry.deployedPilots=BattlefieldSupport.participation(entry);
 if(state.support.plan?.id===entry.signedAt)entry.supportPlan=structuredClone(state.support.plan);
 entry.training=training.map(({pilot,skill,choice,specialization,cost,deployed})=>{
  if(choice){
   const item={id:choice.ability.id,specialization,rank:choice.rank,acquired:choice.existing?.acquired||localDate(),
    points:choice.existing?(choice.existing.points??choice.existing.rank)+choice.points:choice.points};
   pilot.spa=(pilot.spa||[]).filter(ability=>ability.id!==item.id).concat(item);
   if(!choice.existing)pilot.advance=String(numeric(pilot.advance)+1);
   const title=choice.ability.name+(specialization?' · '+specialization:'')+(item.id==='lucky'?' · '+item.rank+' uses':'');
   pilot.training=[pilot.training,title+' · '+cost+' SP · '+entry.contract.name].filter(Boolean).join('\n');
   return {pilotId:pilot.id,name:pilot.name||'Unnamed pilot',ability:title,abilityId:item.id,cost,deployed};
  }
  const before=Number(pilot[skill]);pilot[skill]=String(before-1);pilot.advance=String(numeric(pilot.advance)+1);
  const description=(skill==='gunnery'?'Gunnery':'Piloting')+' '+before+' → '+(before-1)+' · '+cost+' SP · '+entry.contract.name;
  pilot.training=[pilot.training,description].filter(Boolean).join('\n');
  return {pilotId:pilot.id,name:pilot.name||'Unnamed pilot',skill,before,after:before-1,cost,deployed};
 });
 state.ledger.push({date:localDate(),month:String(state.month),event:'Contract resolved · '+entry.contract.name,
  paid:String(result.paid+result.scrap),rep:String(result.rep)});
 if(trainingCost)state.ledger.push({date:localDate(),month:String(state.month),event:'Personnel training · '+entry.contract.name,cost:String(trainingCost)});
 if(bonus||buyout)state.ledger.push({date:localDate(),month:String(state.month),
  event:(buyout?'Opposition buyout · ':'Chain completion bonus · ')+entry.contract.chainName,
  paid:String(buyout?buyoutSP:bonus),rep:buyout?'-2':''});
 if(recruit)state.pilots.push({id:crypto.randomUUID(),name:'Rana Voss',gunnery:'2',piloting:'3',advance:'0',availability:'Available',
  experience:'Elite',training:'Recruited after winning a formal challenge in '+entry.contract.chainName+'.'});
 if(loan){
  result.prototypeDisposition=(retain?'Prototype transferred to the company · ':'Prototype loan closed · ')+String(loan.unit||'Prototype BattleMech').slice(0,230);
  if(retain)delete loan.prototypeLoan;
  else state.roster.splice(state.roster.indexOf(loan),1);
 }
 if(militia){
  const objectives=entry.objectives||MissionObjectives.generate(entry.contract);
  objectives.primary.status=result.outcome==='Completed'?'Achieved':'Failed';
  const survival=objectives.secondaries.find(goal=>goal.id==='militia-survival');
  if(survival)survival.status=result.militiaSurvivors===militia.units.length?'Achieved':'Failed';
  entry.objectives=objectives;
 }
 entry.resolution=result;resolvingContract=undefined;
 $('#resolveContract').close();
 save();render();notify('Contract resolved and settlement recorded.');
}
const storageKey = 'mercenaries-campaign-v1';
const fresh = () => ({version:1,month:1,campaignStart:'',force:{},contract:{},employment:{},roster:[],pilots:[],formations:[],ledger:[],support:BattlefieldSupport.fresh(),installations:[],spaRules:SpecialPilotAbilities.defaults(),board:{options:{traveling:6,model:'standard'}},history:[],draft:null});
function localDate(){const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');}
const numeric = v => Number.isFinite(Number(v)) ? Number(v) : 0;
function validated(source) {
 if (source?.version !== 1) throw Error('Choose a version 1 campaign backup.');
 source={...source,roster:source.vehicleRoster??source.roster,pilots:source.pilotRoster??source.pilots,ledger:source.financialLedger??source.ledger};
 const cleaned = fresh();
 cleaned.support=BattlefieldSupport.restore(source.support);
 cleaned.installations=Infrastructure.restore(source.installations);
 cleaned.spaRules=SpecialPilotAbilities.restoreSettings(source.spaRules);
 const safeId=id=>typeof id==='string'&&/^[a-z0-9-]{1,72}$/i.test(id);
 const acceptId=(id,used)=>{const next=safeId(id)&&!used.has(id)?id:crypto.randomUUID();used.add(next);return next;};
 const pilotIds=new Set(), unitIds=new Set(), formationIds=new Set(), assigned=new Set();
 const formerNames=new Map(), legacyFormations=new Map();
 if(Array.isArray(source.pilots))cleaned.pilots=source.pilots.slice(0,1000).map(pilot=>({...values(pilot,'pilots'),id:acceptId(pilot.id,pilotIds),spa:SpecialPilotAbilities.restoreAbilities(pilot.spa)}));
 if(Array.isArray(source.formations))cleaned.formations=source.formations.slice(0,1000).map(item=>({id:acceptId(item.id,formationIds),name:String(item.name??'').slice(0,120)}));
 cleaned.month=Number.isSafeInteger(source.month)&&source.month>0?source.month:1;
 function values(value, group) {
   if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('The backup contains an invalid sheet.');
   return Object.fromEntries(fields[group].filter(([key]) => ['string','number'].includes(typeof value[key])).map(([key]) => [key,String(value[key]).slice(0,12000)]));
 }
 for (const group of ['force','contract','employment']) cleaned[group]=values(source[group],group);
 for (const group of ['roster','ledger']) {
   if (!Array.isArray(source[group]) || source[group].length>1000) throw Error('The backup contains an invalid row list.');
   cleaned[group]=source[group].map(row=>{
      const clean=values(row,group);
      if(group==='ledger'&&Object.hasOwn(spEvents,row.kind))clean.kind=row.kind;
      if(group==='roster'&&typeof row.sheet?.path==='string'&&row.sheet.path.length<=1024&&/\.(ssw|saw)$/i.test(row.sheet.path)){
        clean.sheet={path:row.sheet.path,repoId:Number.isSafeInteger(row.sheet.repoId)?row.sheet.repoId:null};
      }
      if(group==='roster'){
        clean.id=acceptId(row.id,unitIds);
        if(typeof row.prototypeLoan==='string'&&row.prototypeLoan.length<=32)clean.prototypeLoan=row.prototypeLoan;
        if(typeof row.spaPlatform==='string'&&Object.hasOwn(SpecialPilotAbilities.platforms,row.spaPlatform))clean.spaPlatform=row.spaPlatform;
        if(typeof row.spaDetected==='string'&&Object.hasOwn(SpecialPilotAbilities.platforms,row.spaDetected))clean.spaDetected=row.spaDetected;
        if(row.combat&&typeof row.combat==='object'){
          clean.combat=Object.fromEntries(['armor','internal','ammo','weapons','criticals'].map(group=>{
            const values=row.combat[group];
            return [group,Object.fromEntries(Object.entries(values&&typeof values==='object'?values:{})
              .filter(([key,value])=>key.length<=320&&Number.isSafeInteger(value)&&value>0&&value<=50000).slice(0,500))];
          }));
        }
        if(Number.isInteger(row.introductionYear)&&row.introductionYear>0&&row.introductionYear<=9999)clean.introductionYear=row.introductionYear;
        if(typeof row.config==='string')clean.config=row.config.slice(0,120);
        if(formationIds.has(row.formationId))clean.formationId=row.formationId;
        else if(typeof row.formation==='string'&&row.formation.trim()){
          const name=row.formation.trim().slice(0,120);
          if(!legacyFormations.has(name)){
            const id=acceptId(null,formationIds);legacyFormations.set(name,id);cleaned.formations.push({id,name});
          }
          clean.formationId=legacyFormations.get(name);
        }
        let pilotId=row.pilotId;
        if(!pilotIds.has(pilotId)&&typeof row.pilot==='string'&&row.pilot.trim()){
          const name=row.pilot.trim();
          if(!formerNames.has(name)){
            const id=acceptId(null,pilotIds);formerNames.set(name,id);cleaned.pilots.push({...values({...row,name},'pilots'),id});
          }
          pilotId=formerNames.get(name);
        }
        if(pilotIds.has(pilotId)&&!assigned.has(pilotId)){clean.pilotId=pilotId;assigned.add(pilotId);}
      }
      return clean;
    });
 }
 if(source.board?.options) cleaned.board.options=ContractBoard.settings(source.board.options);
 const published=source.board?.published;
 if(Number.isInteger(published?.seed)&&published.seed>=0&&published.seed<=4294967295&&published.options){
   cleaned.board.published={options:ContractBoard.settings(published.options),seed:published.seed};
 }
 const draft=source.draft;
 const base=validSteps(draft?.base),steps=validSteps(draft?.steps);
 if(base&&steps&&typeof draft.id==='string'&&draft.id.length<=60){
   const travels=draft.travels===true;
   cleaned.draft={id:draft.id,base,steps,scale:Math.max(1,Math.min(100,Math.floor(numeric(draft.scale)))),
     grossTravel:travels?Math.max(0,Math.min(2000000,numeric(draft.grossTravel))):0,travels};
   if(!travels)cleaned.draft.steps.transport=base.transport;
 }
 const historySources=[source.history,source.msrbHistory,source.contract?.history];
 for(const history of historySources){
   if(history!=null&&!Array.isArray(history))throw Error('MSRB History must be an array of contract records.');
 }
 const history=historySources.find(entries=>entries?.length)||[];
 if(history.length){
   cleaned.history=history.map((entry,index)=>{
     const label='MSRB History entry '+(index+1);
     if(!entry||typeof entry!=='object'||Array.isArray(entry))throw Error(label+' must be a contract record.');
     const contract=values(entry.contract??entry,'contract');
     if(!contract.name?.trim())throw Error(label+' needs a contract name.');
     const date=typeof entry.signedAt==='string'?Date.parse(entry.signedAt):NaN;
     const signedAt=Number.isFinite(date)?new Date(date).toISOString():undefined;
     const recorded=entry.resolution??(entry.outcome?{
       outcome:entry.outcome,month:entry.resolvedMonth??entry.month,paid:entry.paid,scrap:entry.scrap,rep:entry.rep,notes:entry.notes
     }:null);
     const resolution=recorded?cleanResolution({...recorded,month:Number(recorded.month)},true):undefined;
     if(recorded&&!resolution)throw Error(label+' needs a resolution outcome of Completed, Failed, or Terminated.');
     if(!signedAt&&!resolution)throw Error(label+' needs a signing date for an active contract or a resolution for a past mission.');
     const start=Number(entry.startMonth);
     return {signedAt,campaignDate:campaignDateText(entry.campaignDate)||undefined,offerId:typeof entry.offerId==='string'?entry.offerId.slice(0,60):undefined,
       contract,agreement:values(entry.agreement??{},'employment'),company:String(entry.company||'').slice(0,12000),
       startMonth:Number.isSafeInteger(start)&&start>0?start:1,
        resolution,objectives:MissionObjectives.restore(entry.objectives),twist:MissionObjectives.restoreTwist(entry.twist),intelligenceQuality:MissionObjectives.quality(entry.intelligenceQuality),
        deployedPilots:Array.isArray(entry.deployedPilots)?entry.deployedPilots.filter(id=>typeof id==='string').slice(0,1000):[],
        supportPlan:entry.supportPlan?BattlefieldSupport.restore({plan:entry.supportPlan}).plan:undefined,
        training:Array.isArray(entry.training)?entry.training.filter(row=>row&&(['gunnery','piloting'].includes(row.skill)||typeof row.ability==='string')).slice(0,1000).map(row=>({pilotId:String(row.pilotId||''),name:String(row.name||'').slice(0,120),skill:row.skill,ability:typeof row.ability==='string'?row.ability.slice(0,250):undefined,abilityId:typeof row.abilityId==='string'?row.abilityId.slice(0,100):undefined,before:numeric(row.before),after:numeric(row.after),cost:numeric(row.cost),deployed:row.deployed===true})):[],
        key:contractKey(contract),reputationUsed:Math.max(0,Math.min(200,Math.floor(numeric(entry.reputationUsed)))),
       exchanges:Math.max(0,Math.min(2,Math.floor(numeric(entry.exchanges)))),
       steps:validSteps(entry.steps)||undefined,offeredSteps:validSteps(entry.offeredSteps)||undefined};
   });
 }
 cleaned.campaignStart=source.campaignStart===''?'':campaignDateText(source.campaignStart)||inferredCampaignStart(cleaned);
 return cleaned;
}
const $ = selector => document.querySelector(selector);
const notify = message => { $('#status').textContent = message; };
let state = fresh();
try {const saved=localStorage.getItem(storageKey); if(saved) state=validated(JSON.parse(saved));}
catch {notify('Saved campaign could not be loaded. You can import a backup.');}
let active='mechs';
let pdfURL;
const esc = text => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = new Intl.NumberFormat();
function save(queueSync=true) {
 try {localStorage.setItem(storageKey,JSON.stringify(state));notify('Saved on this device.');if(queueSync)scheduleCompanySync();}
 catch {notify('Local storage is unavailable. Export a backup to keep your changes.');}
}
function control(group, [key,label,type='text'], index) {
 const row = index===undefined ? state[group] : state[group][index];
 const data = 'data-group="'+group+'" data-key="'+key+'"'+(index===undefined?'':' data-index="'+index+'"');
 const value=esc(row[key]);
 const locked=group==='contract'&&state.draft&&['scale','base','baseSP','support','supportMode','transport','transportSP','salvage','salvageMode','command'].includes(key);
 const input=type==='textarea'?'<textarea '+data+' maxlength="12000"'+(group==='contract'&&key==='brief'?' rows="12"':'')+'>'+value+'</textarea>':'<input '+data+' type="'+type+'"'+(type==='number'?' step="any"':'')+' value="'+value+'"'+(locked?' readonly':'')+'>';
 const field='<label>'+label+input+'</label>';
 return group==='roster'&&key==='unit'?'<div>'+field+'<div class="roster-unit-matches" aria-live="polite"></div></div>':field;
}
const inputs = (group,index) => fields[group].map(field=>control(group,field,index)).join('');
function totals() {
 let balance=numeric(state.contract.starting);
 const finances=companyFinances(state);
 state.ledger.forEach((row,index)=>{
   balance += numeric(row.cover)+numeric(row.paid)-numeric(row.cost);
   const cell=$('[data-balance="'+index+'"]');
   if(cell) cell.textContent=fmt.format(balance);
 });
 const bv=state.roster.reduce((sum,row)=>sum+numeric(row.bv),0);
 $('#balance').textContent=fmt.format(balance)+' SP';
 $('#rep').textContent=fmt.format(finances.reputation);
 const summary=$('#companyFinances');
 if(summary)summary.textContent='Current SP '+fmt.format(finances.currentSP)+' · Reputation '+fmt.format(finances.reputation)+' · Scale '+finances.scale+' · Monthly upkeep '+fmt.format(finances.monthlyUpkeepSP)+' SP';
 $('#bv').textContent=fmt.format(bv)+(state.force.bv ? ' / '+fmt.format(numeric(state.force.bv)) : '');
 $('#rosterCount').textContent=fmt.format(state.pilots.length);
 const advances=$('#forceAdvances');
 if(advances)advances.textContent=fmt.format(state.pilots.reduce((sum,pilot)=>sum+numeric(pilot.advance),0));
 $('#campaignName').textContent=state.force.name || 'Campaign sheets';
}
function recordCrew(row,editable=false){
 const roster=state.roster;
 const pilot=state.pilots.find(pilot=>pilot.id===row.pilotId);
 return {...pilot,special:SpecialPilotAbilities.summarize(pilot),damage:row.damage,repair:row.repair,combat:row.combat,introductionYear:row.introductionYear??null,
  saveCombat:editable?combat=>{
   if(state.roster!==roster||!roster.includes(row))return false;
   row.combat=combat;save();return true;
  }:undefined};
}
function unitLabel(row,index){return row.unit||'Unit '+(index+1);}
function unitLink(row,index) {
 const label=esc(unitLabel(row,index));
 return row.sheet?'<a href="#mechSheet" data-action="view-unit-sheet" data-index="'+index+'">'+label+'</a>':label;
}
function pilotAssignment(pilot){
 const unit=pilotUnit(pilot);
 return unit?'Assigned to '+(unit.unit?.trim()||'unnamed unit'):'';
}
function pilotOptionLabel(pilot){
 const status=pilotAssignment(pilot)||pilot.availability;
 return (pilot.name||'Unnamed pilot')+(status?' · '+status:'');
}
function updatePilotOptionLabels(pilot){
 if(!pilot)return;
 for(const option of document.querySelectorAll('select[data-pilot-unit] option[value="'+pilot.id+'"]')){
  option.textContent=pilotOptionLabel(pilot);
 }
}
function pilotOptions(row) {
 const selected=state.pilots.find(pilot=>pilot.id===row.pilotId);
 const options=state.pilots.map(pilot=>'<option value="'+esc(pilot.id)+'"'+(pilot===selected?' selected':'')+'>'+esc(pilotOptionLabel(pilot))+'</option>').join('');
 return '<label>Assigned pilot<select data-pilot-unit="'+row.id+'"><option value="">Unassigned</option>'+options+'</select></label>'+
  (selected?'<p data-pilot-summary="'+esc(selected.id)+'">Gunnery '+esc(selected.gunnery||'—')+' · Piloting '+esc(selected.piloting||'—')+
  '<br>Special pilot abilities: '+esc(SpecialPilotAbilities.summarize(selected)||'—')+'</p>':'');
}
function spaSettingsPanel(){
 const settings=SpecialPilotAbilities.settingsFields.map(([key,label])=>'<label class="inline-check"><input type="checkbox" data-spa-setting="'+key+'"'+
  (state.spaRules[key]?' checked':'')+'>'+esc(label)+'</label>').join('');
 return '<details class="sheet"><summary>Special Pilot Ability settings</summary><div class="fields">'+settings+
  '<label>Iron Will cost<select data-spa-setting="iron"><option value="1"'+(state.spaRules.iron===1?' selected':'')+'>1 SPA point</option>'+
  '<option value="2"'+(state.spaRules.iron===2?' selected':'')+'>2 SPA points</option></select></label></div>'+
  '<p>Turn off the full catalog to require confirmation of an eligible MechWarrior card. If you entered abilities in a pilot’s notes, count their slots and points before purchasing more.</p></details>';
}
function spaPlatformField(row){
 return '<label>SPA unit type<select data-spa-unit="'+esc(row.id)+'">'+Object.entries(SpecialPilotAbilities.platforms).map(([id,name])=>
  '<option value="'+esc(id)+'"'+((row.spaPlatform||'')===id?' selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>';
}
function renderPilots() {
 const pilotRows=state.pilots.map((pilot,index)=>{
  const assignment=pilotAssignment(pilot);
  const details=fields.pilots.map(field=>assignment&&field[0]==='availability'?'<label>Assignment<output>'+esc(assignment)+'</output></label>':control('pilots',field,index)).join('');
  return '<section class="row"><div class="section-head"><h3>'+esc(pilot.name||'New pilot')+
  '</h3><button data-action="remove-pilot" data-index="'+index+'">Remove pilot</button></div><div class="fields">'+details+'</div>'+(pilot.spa?.length?'<p>Purchased abilities: '+esc(SpecialPilotAbilities.summarize({...pilot,special:''}))+'</p>':'')+'</section>';
 }).join('');
 return spaSettingsPanel()+'<section class="sheet"><div class="section-head"><h2>Pilot roster</h2><button data-action="add-pilot">+ Add pilot</button></div>'+
  '<div class="fields"><label>Force skill advances<output id="forceAdvances"></output></label></div>'+pilotRows+'</section>';
}
function renderFormations() {
 const units=state.roster.map((row,index)=>({row,index}));
 const groups=[...state.formations];
 if(units.some(({row})=>!row.formationId))groups.unshift({id:'',name:'Unassigned'});
 const formations=groups.map(formation=>{
  const members=units.filter(({row})=>(row.formationId||'')===formation.id);
  return '<section class="sheet"><div class="section-head"><h3>'+esc(formation.name)+'</h3><div class="actions">'+
   '<button data-action="add-unit" data-formation="'+formation.id+'">+ Add unit</button>'+
   '<button data-action="formation-sheets" data-formation="'+formation.id+'"'+(members.some(({row})=>row.sheet)?'':' disabled')+'>View formation sheets</button></div></div>'+
   members.map(({row,index})=>'<div class="row"><div class="section-head"><h4>'+unitLink(row,index)+(row.config?' · '+esc(row.config):'')+'</h4><div class="actions">'+
    '<button data-action="link-unit" data-index="'+index+'">'+(row.sheet?'Change linked sheet':'Find unit')+'</button>'+
    (row.prototypeLoan?'<span>Employer loan</span>':'<button data-action="remove" data-group="roster" data-index="'+index+'">Remove unit</button>')+'</div></div><div class="fields">'+inputs('roster',index)+pilotOptions(row)+spaPlatformField(row)+'</div></div>').join('')+'</section>';
 }).join('');
 return '<section class="sheet"><h2>Unit roster</h2><form id="formationForm" class="actions"><label>Formation name<input name="name" maxlength="120" required></label><button class="primary">+ Add formation</button></form></section>'+formations;
}
function render() {
 $('#tabs').querySelectorAll('button').forEach(button=>button.setAttribute('aria-current',button.dataset.tab===active));
 const panel=$('#panel');
 if(active==='bsp'){
   panel.innerHTML=BattlefieldSupport.render();
 } else if(active==='board'){
   panel.innerHTML=renderBoard();
 } else if(active==='history'){
   panel.innerHTML=renderHistory();
 } else if(active==='reference'){
   panel.replaceChildren($('#reference').content.cloneNode(true));
   showPDF();
 } else if(active==='mechs'){
   panel.innerHTML='<section class="sheet"><h2>Mercenary force record</h2><div class="fields">'+inputs('force')+
    '</div></section>'+renderFormations();
 } else if(active==='pilots'){
   panel.innerHTML=renderPilots();
 } else if(active==='contract'){
   panel.innerHTML=campaignTimePanel()+'<section class="sheet"><h2>Company finances</h2><p id="companyFinances"></p></section><section class="sheet"><div class="section-head"><h2>Mercenary contract record</h2><button class="primary" data-action="sign-contract">Sign contract</button></div><div class="fields">'+fields.contract.filter(([key])=>key!=='brief'&&key!=='planning'&&!key.startsWith('infrastructure')&&!chainFields.includes(key)&&key!=='prototypeTransfer'&&key!=='prototypePlatform'&&!key.startsWith('militia')).map(field=>control('contract',field)).join('')+'</div></section>'+
    '<section class="sheet"><button type="button" data-action="mark-global">Mark contract global</button>'+control('contract',fields.contract.find(([key])=>key==='brief'))+
    '<details><summary>Mission planning</summary>'+control('contract',fields.contract.find(([key])=>key==='planning'))+'</details></section>' +chainControls()+negotiationPanel()+'<section class="sheet"><div class="section-head"><h2>Financial ledger</h2><button class="primary" data-action="add" data-group="ledger">Add transaction</button></div><p>Coverage and payments add to the balance. Enter costs as positive amounts to subtract them.</p>'+
     (state.ledger.length?'<div class="ledger"><table><thead><tr>'+fields.ledger.map(([,label])=>'<th scope="col">'+label+'</th>').join('')+'<th scope="col">Balance</th><th scope="col">Actions</th></tr></thead><tbody>'+
       state.ledger.map((row,index)=>'<tr>'+fields.ledger.map(field=>'<td>'+control('ledger',field,index)+'</td>').join('')+'<td data-balance="'+index+'"></td><td><button data-action="remove" data-group="ledger" data-index="'+index+'">Remove</button></td></tr>').join('')+'</tbody></table></div>':'<p>No transactions recorded.</p>')+'</section>';
 } else {
   panel.innerHTML='<section class="sheet"><h2>Employment agreement</h2><p>Record negotiated terms and signatories. The original agreement is available under Rulebook &amp; backups.</p><div class="actions"><button data-action="copy-terms">Copy from force and contract</button></div><div class="fields">'+inputs('employment')+'</div></section>';
 }
 totals();
}
function pdfStore(mode, operation) {
 return new Promise((resolve,reject)=>{
   if (!window.indexedDB) {reject(Error('Local attachment storage unavailable'));return;}
   const open=indexedDB.open('mercenaries-reference',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('files');
   open.onerror=()=>reject(open.error);
   open.onsuccess=()=>{
     const db=open.result;
     const tx=db.transaction('files',mode);
     const request=operation(tx.objectStore('files'));
     tx.oncomplete=()=>{db.close();resolve(request.result);};
     tx.onabort=()=>{db.close();reject(tx.error);};
   };
 });
}
function showPDF() {
 const links=$('#pdfLinks');
 if(!links) return;
 links.replaceChildren();
 if(!pdfURL) return;
 for(const [label,page] of [['Rulebook',1],['Battlefield Support',6],['Chaos Campaign',19],['Contract record',35],['Force record',36],['Employment agreement',37]]){
   const a=document.createElement('a');
   a.href=pdfURL+'#page='+page;
   a.target='_blank';
   a.rel='noopener';
   a.textContent=label;
   links.append(a);
 }
}
function attachPDF(blob) {
 if(pdfURL) URL.revokeObjectURL(pdfURL);
 pdfURL=URL.createObjectURL(blob);
 showPDF();
}
pdfStore('readonly', store=>store.get('rulebook')).then(blob=>{if(blob && !pdfURL) attachPDF(blob);}).catch(()=>{});
function exportBackup() {
 const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
 const a=document.createElement('a');
 a.href=url;a.download='mercenaries-campaign.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('#tabs').addEventListener('click', event=>{
 const tab=event.target.closest('[data-tab]');
 if(tab){active=tab.dataset.tab;render();}
});
const rosterSearches=new WeakMap();
function rosterNameInput(input) {
 return input.matches('input[data-group="roster"][data-key="unit"]');
}
function applyUnitDetails(row,details,refresh=true){
 if(!details||!state.roster.includes(row))return;
 if(details.config!==undefined)row.config=details.config;
 if(details.introductionYear!==undefined){
  if(details.introductionYear===null)delete row.introductionYear;
  else row.introductionYear=details.introductionYear;
 }
 if(details.spaDetected)row.spaDetected=details.spaDetected;
 if(details.scrap!==undefined)row.scrap=String(details.scrap);
 if(details.bv!==undefined&&details.bv!=='')row.bv=String(details.bv);
 if(refresh){save();render();}
}
function saveRosterLink(row,ref,title,bv,input,details) {
 if(!state.roster.includes(row))return;
 const restoreFocus=document.activeElement===input;
 if(row.sheet&&(row.sheet.path!==ref.path||row.sheet.repoId!==ref.repoId))delete row.combat;
 row.sheet=ref;row.unit=title;delete row.config;
 applyUnitDetails(row,details,false);
 if(bv!=='')row.bv=bv;
 save();render();
 if(restoreFocus)$('[data-group="roster"][data-key="unit"][data-index="'+state.roster.indexOf(row)+'"]')?.focus();
}
function queueRosterSearch(input,autoLink=false) {
 const row=state.roster[Number(input.dataset.index)];
 const list=input.parentElement.nextElementSibling;
 const name=input.value.trim();
 const previous=rosterSearches.get(input);
 if(autoLink&&previous?.name===name){
  previous.autoLink=true;
  if(previous.exact)previous.choose(previous.exact);
  return;
 }
 clearTimeout(previous?.timer);
 const search={name,autoLink};
 rosterSearches.set(input,search);
 const current=()=>input.isConnected&&rosterSearches.get(input)===search&&state.roster.includes(row)&&input.value.trim()===name&&!row.sheet;
 list.replaceChildren();
 if(!name||row.sheet)return;
 async function choose(entry) {
  if(!current()||search.selecting)return;
  search.selecting=true;
  try {
   const {ref,title,bv,...details}=await MechLibrary.readRosterEntry(entry);
   if(current())saveRosterLink(row,ref,title,bv,input,details);
  } catch(error) {
   if(current())list.textContent=error.message;
  } finally {search.selecting=false;}
 }
 search.choose=choose;
 search.timer=setTimeout(async ()=>{
  try {
   const {exact,matches,total,ready}=await MechLibrary.searchRoster(name);
   if(!current())return;
   search.exact=exact;
   if(search.autoLink&&exact){await choose(exact);return;}
   if(!ready){
    list.textContent='Connect GitHub or load a local ZIP in Mech lookup to search.';
    return;
   }
   if(!matches.length){
    const add=document.createElement('button');add.type='button';add.textContent='Add this design';
    add.addEventListener('click',()=>{if(current())MechLibrary.add(name,(ref,title,bv,details)=>saveRosterLink(row,ref,title,bv,input,details));});
    list.append(add);return;
   }
   const picker=document.createElement('div');
   picker.className='actions';
   for(const entry of matches){
    const button=document.createElement('button');
    button.type='button';
    const duplicated=matches.some(other=>other!==entry&&other.label===entry.label);
    button.textContent=duplicated?entry.label+' · '+entry.path.split('/').slice(0,-1).join('/'):entry.label;
    button.title=entry.path;
    button.addEventListener('click',()=>choose(entry));
    picker.append(button);
   }
   list.append(picker);
   if(total>matches.length){
    const hint=document.createElement('small');
    hint.textContent=total+' matches. Keep typing or open the full picker.';
    list.append(hint);
   }
  } catch(error) {
   if(current())list.textContent=error.message;
  }
 },autoLink?0:180);
}
$('#panel').addEventListener('keydown',event=>{
 if(event.key==='Enter'&&rosterNameInput(event.target)){
  event.preventDefault();queueRosterSearch(event.target,true);
 }
});
$('#panel').addEventListener('input',event=>{
 const {group,key,index}=event.target.dataset;
 if(!group || !key) return;
 const row=index===undefined?state[group]:state[group][Number(index)];
 const previousValue=row[key];
 row[key]=event.target.value;
 if(group==='pilots'){
  if(key==='name')event.target.closest('.row').querySelector('h3').textContent=row.name||'New pilot';
  if(['name','availability'].includes(key))updatePilotOptionLabels(row);
  if(['gunnery','piloting','special'].includes(key)){
   for(const summary of document.querySelectorAll('[data-pilot-summary="'+row.id+'"]')){
    summary.replaceChildren('Gunnery '+(row.gunnery||'—')+' · Piloting '+(row.piloting||'—'),document.createElement('br'),'Special pilot abilities: '+(SpecialPilotAbilities.summarize(row)||'—'));
   }
  }
 }
 if(group==='roster'&&key==='unit'){
  const container=event.target.closest('.row');
  if(row.sheet&&row.unit.trim()!==(previousValue||'').trim()){
   delete row.sheet;
   row.bv='';row.scrap='';delete row.config;delete row.combat;delete row.spaDetected;
   container.querySelector('input[data-key="scrap"]').value='';
   container.querySelector('input[data-key="bv"]').value='';
   container.querySelector('[data-action="unlink-unit"]')?.remove();
   container.querySelector('[data-action="link-unit"]').textContent='Link unit sheet';
  }
  container.querySelector('h4').innerHTML=unitLink(row,Number(index))+(row.config?' · '+esc(row.config):'');
  updatePilotOptionLabels(state.pilots.find(pilot=>pilot.id===row.pilotId));
  queueRosterSearch(event.target);
 }

 save();totals();
});
$('#resolveContract form[data-resolution]').addEventListener('submit',resolveContract);
$('#resolveContract form[data-resolution]').addEventListener('change',updateTrainingTotal);
$('#panel').addEventListener('click',event=>{
 const button=event.target.closest('[data-action]');
 if(!button) return;
 const {action,group,index}=button.dataset;
 if(action==='view-local-contracts'){contractView='local';render();return;}
 if(action==='view-global-contracts'){contractView='global';readGlobalContracts();return;}
 if(action==='load-global-contract'){loadGlobalContract(Number(index));return;}
 if(action==='open-skies'){loadOpenSkies();return;}
 if(action==='mark-global'){
  if(activeContract()){notify('Only unsigned contracts can be marked global.');return;}
  const negotiation=currentNegotiation();
  if(negotiation&&!negotiation.valid){notify('Adjust negotiation steps before sharing this offer.');return;}
  publishGlobalContracts([applyNegotiatedTerms(state.contract,state.draft)],false);return;
 }
 if(action==='load-chain-branch'){loadChainBranch(state.history[Number(index)],Number(button.dataset.branch));return;}
 if(action==='continue-chain'){applyChapter(nextChapter(state.history[Number(index)]));return;}
 if(action==='copy-chapter'){
  const record=nextChapter(state.history[Number(index)]);if(record)copyChapter(record);return;
 }
 if(action==='import-chapter'){
  const raw=prompt('Paste the chapter handoff from the previous company.');
  if(raw)try{applyChapter(JSON.parse(raw));}catch{notify('The chapter handoff is not valid JSON.');}
  return;
 }
 if(action==='print-contract'){openSignedContractPrint(state.history[Number(index)]);return;}
 if(action==='roll-mission-twist'){
  const entry=activeContract();
  if(!entry)return;
  if(entry.twist&&!confirm('Replace the saved mission twist with a new roll?'))return;
  entry.twist=MissionObjectives.rollTwist(entry,entry.intelligenceQuality);save();render();focusMissionTwist(entry);
  return;
 }
 if(['reveal-twist','twist-bonus','twist-follow-up'].includes(action)){
  const follow=action==='twist-follow-up';
  const entry=follow?state.history[Number(index)]:activeContract();
  const twist=entry?.twist;
  const item=twist&&MissionObjectives.twistDetails(twist).events.find(event=>event.id===button.dataset.twistId);
  if(!item)return;
  if(action==='reveal-twist'&&!item.revealed){
   twist.revealed.push(item.id);save();render();focusMissionTwist(entry);
  }else if(action==='twist-bonus'&&item.revealed&&item.createsSecondaryObjective&&entry.objectives?.secondaries.length<5){
   const mission=entry.objectives;
   const condition=prompt('What must the players do to complete this optional objective?',item.playerRevealText)?.trim();
   if(!condition)return;
   const goal={id:'twist-'+item.id,category:'Recovery',title:item.title,condition,status:'Pending'};
   entry.objectives=MissionObjectives.restore({...mission,secondaries:[...mission.secondaries,goal]});
   save();render();focusMissionTwist(entry);
  }else if(follow&&item.revealed&&item.followUpContract&&entry.resolution){
   if(activeContract()){notify('Resolve the active contract before drafting a follow-up.');return;}
   if(!confirm('Draft this follow-up on the Contract sheet? This replaces the current unsigned terms.'))return;
   const lead=item.followUpContract;
   const {starting,reputation}=state.contract;
   state.contract={starting,reputation,name:lead.name,action:lead.action,scale:state.force.scale||entry.contract.scale,
    employer:entry.contract.employer,location:entry.contract.location,brief:'Primary objective: '+lead.objective};
   state.draft=null;active='contract';save();render();notify('Follow-up drafted. Review the employer, destination and terms before signing.');
  }
  return;
 }
 if(action==='add-secondary'){
  const entry=activeContract(),mission=entry?.objectives;
  if(!mission||mission.secondaries.length>=5)return;
  const available=MissionObjectives.candidates(mission.primary).filter(goal=>!mission.secondaries.some(saved=>saved.id===goal.id));
  if(available.length){
   const goal=available[Math.floor(Math.random()*available.length)];
   entry.objectives=MissionObjectives.restore({...mission,secondaries:[...mission.secondaries,goal]});save();render();
  }
  return;
 }
 if(action==='generate-objectives'){
  const entry=activeContract();
  if(entry&&!entry.objectives){entry.objectives=MissionObjectives.generate(entry.contract);save();render();}
  return;
 }
 if(action==='bsp-reference-sheet'){event.preventDefault();BattlefieldSupport.openReferenceSheet();return;}
 const row=state.roster[Number(index)];
 if(action==='add-pilot'){
  if(state.pilots.length>=1000)return;
  state.pilots.push({id:crypto.randomUUID(),gunnery:'4',piloting:'5',advance:'0',availability:'Available'});
  save();render();$('[data-group="pilots"][data-index="'+(state.pilots.length-1)+'"]')?.focus();return;
 }
 if(action==='remove-pilot'){
  const pilot=state.pilots[Number(index)];
  if(!confirm('Remove '+(pilot.name||'this pilot')+' from the pilot roster?'))return;
  for(const unit of state.roster)if(unit.pilotId===pilot.id)delete unit.pilotId;
  state.pilots.splice(Number(index),1);save();render();return;
 }
 if(action==='add-unit'){
  if(state.roster.length>=1000)return;
  state.roster.push({id:crypto.randomUUID(),formationId:button.dataset.formation});
  save();render();$('[data-group="roster"][data-key="unit"][data-index="'+(state.roster.length-1)+'"]')?.focus();return;
 }
 if(action==='militia-sheet'){viewMilitiaSheet(state.history[Number(index)],Number(button.dataset.unit));return;}
 if(action==='assign-prototype'){
  const loan=prototypeLoan(activeContract());
  if(loan)MechLibrary.pick(loan.sheet?loan.unit:'',(ref,title,bv,details)=>saveRosterLink(loan,ref,title,bv,undefined,details));
  return;
 }
 if(action==='link-unit'){
  const roster=state.roster;
  MechLibrary.pick(row.unit,(ref,title,bv,details)=>{
   if(state.roster!==roster||!roster.includes(row))return;
   saveRosterLink(row,ref,title,bv,undefined,details);
  });return;
 }
 if(action==='unlink-unit'){delete row.sheet;save();render();return;}
 if(action==='view-unit-sheet'){event.preventDefault();MechLibrary.view(row.sheet,row.config,details=>applyUnitDetails(row,details),recordCrew(row,true));return;}
 if(action==='formation-sheets'){
  const formation=button.dataset.formation;
  MechLibrary.formation(state.formations.find(item=>item.id===formation)?.name||'Unassigned',state.roster.filter(unit=>(unit.formationId||'')===formation).map(unit=>({...unit,pilot:recordCrew(unit)})));return;
 }
 if(action==='export'){exportBackup();return;}
 if(action==='advance-month'){advanceMonth();return;}
 if(action==='installation-history'){active='history';render();return;}
 if(action==='resolve-contract'){openResolution();return;}
 if(action==='sign-contract'){signContract();return;}
 if(action==='manual-terms'){
   if(confirm('Edit this contract as a manual entry? The offer’s negotiation limits will no longer apply.')){
     state.draft=null;save();render();
   }
   return;
 }
 if(action==='reset-negotiation'){
   state.draft.steps={...state.draft.base};state.contract=applyNegotiatedTerms(state.contract,state.draft);
   save();render();return;
 }
 if(action==='export-board'){exportBoard();return;}
 if(action==='load-offer'){loadOffer(Number(index));return;}
 if(action==='add'){
   if(state[group].length>=1000){notify('This sheet has reached 1,000 rows.');return;}
   state[group].push(group==='ledger'?{date:localDate(),month:String(state.month)}:{});
 } else if(action==='remove'){
   if(group==='roster'&&row?.prototypeLoan){notify('Close or transfer the prototype loan in contract settlement.');return;}
   if(!confirm('Remove this row from the campaign?')) return;
   state[group].splice(Number(index),1);
 } else if(action==='copy-terms'){
   const proposed={employer:state.contract.employer,unit:state.force.name,assignment:state.contract.action,location:state.contract.location,transport:state.contract.transport,pay:state.contract.baseSP,support:[state.contract.supportMode,state.contract.support && state.contract.support+'%'].filter(Boolean).join(' '),salvage:state.contract.salvageMode==='Exchange'?'Exchange':[state.contract.salvageMode,state.contract.salvage && state.contract.salvage+'%'].filter(Boolean).join(' '),command:state.contract.command};
   for(const [key,value] of Object.entries(proposed)) if(value&&!state.employment[key]) state.employment[key]=value;
 }
 save();render();
 if(action==='add') $('[data-group="'+group+'"][data-index="'+(state[group].length-1)+'"]')?.focus();
});
$('#panel').addEventListener('change',async event=>{
 if(event.target.id==='campaign-start-date'){
  state.campaignStart=campaignDateText(event.target.value);
  save();render();$('#campaign-start-date')?.focus();return;
 }
 if(event.target.hasAttribute('data-mission-intelligence')){
  const entry=activeContract();
  if(entry){entry.intelligenceQuality=MissionObjectives.quality(event.target.value);save();}
  return;
 }
 const {missionChoice}=event.target.dataset;
 if(missionChoice||event.target.hasAttribute('data-mission-modifier')){
  const entry=activeContract();
  if(!entry?.objectives)return;
  const next={...entry.objectives,secondaries:[...entry.objectives.secondaries]};
  if(missionChoice==='primary')next.primary=MissionObjectives.byId(event.target.value)||next.primary;
  else if(missionChoice==='secondary'){
   const slot=Number(event.target.dataset.objectiveSlot),goal=MissionObjectives.byId(event.target.value);
   if(!next.secondaries[slot])return;
   if(goal)next.secondaries[slot]=goal;
   else next.secondaries.splice(slot,1);
  }else next.modifier=event.target.value;
  entry.objectives=MissionObjectives.restore(next);save();render();return;
 }
 const {spaSetting,spaUnit}=event.target.dataset;
 if(spaSetting){state.spaRules[spaSetting]=spaSetting==='iron'?Number(event.target.value):event.target.checked;save();return;}
 if(spaUnit){const unit=state.roster.find(row=>row.id===spaUnit);if(unit){unit.spaPlatform=event.target.value;save();}return;}
 const unitId=event.target.dataset.pilotUnit;
 if(unitId){
  const unit=state.roster.find(row=>row.id===unitId);
  if(!unit)return;
  const id=event.target.value;
  if(id){
   const previous=state.roster.find(row=>row!==unit&&row.pilotId===id);
   if(previous&&!confirm('Reassign this pilot from '+(previous.unit||'another unit')+'?')){event.target.value=unit.pilotId||'';return;}
   if(previous)delete previous.pilotId;
   unit.pilotId=id;
  }else delete unit.pilotId;
  save();render();return;
 }
 if(rosterNameInput(event.target))queueRosterSearch(event.target,true);
 const term=event.target.dataset.negotiation;
 if(term&&state.draft){
   const steps=validSteps({...state.draft.steps,[term]:Number(event.target.value)});
   if(!steps)return;
   state.draft.steps=steps;state.contract=applyNegotiatedTerms(state.contract,state.draft);
   save();render();$('[data-negotiation="'+term+'"]')?.focus();return;
 }
 const file=event.target.files?.[0];
 if(!file) return;
 try{
   if(event.target.id==='attach'){
     if(!(await file.slice(0,1024).text()).includes('%PDF-')) throw Error('Choose a PDF rulebook.');
     attachPDF(file);
     try {await pdfStore('readwrite',store=>store.put(file,'rulebook'));notify('Rulebook attached and saved on this device.');}
     catch {notify('Rulebook attached for this session. Device storage is unavailable.');}
   } else if(event.target.id==='restore'){
     if(file.size>25_000_000) throw Error('The backup file is too large.');
     const restored=validated(JSON.parse(await file.text()));
     if(!confirm('Replace this device’s campaign with the backup?')) return;
     keepPreviousCompany();detachCompany();delete syncConfig.pendingPath;storeSyncConfig();
     state=restored;if(restored.history.length)active='history';save(false);render();syncStatus(historyImportStatus(restored));
   }
 } catch(error){notify(error.message);}
 finally{event.target.value='';}
});
let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;$('#install').hidden=false;});
$('#install').addEventListener('click',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;$('#install').hidden=true;}});
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>notify('Offline installation is unavailable on this connection.'));

let contractView='local';
let globalContracts=[];
let globalContractRepo;
let globalBusy=false;
let globalStatus='';
let globalRange={min:'1',max:'3'};
function sharedTerms(source){
 if(!source||typeof source!=='object'||Array.isArray(source))return null;
 const excluded=['starting','reputation'];
 const result=Object.fromEntries(fields.contract.flatMap(([key])=>{
  const value=source[key];
  return excluded.includes(key)||!['number','string'].includes(typeof value)?[]:[[key,String(value).slice(0,12000)]];
 }));
 return result.name?.trim()&&result.employer?.trim()?result:null;
}
function offerTerms(o){
 return {name:o.type===o.mission?o.type:o.type+' — '+o.mission,employer:o.employer,parentFaction:o.parentFaction||'',opforFaction:o.opforFaction||'',action:o.type,location:o.destination,
  scale:String(o.scale),base:String(o.base),baseSP:String(o.monthly),months:String(o.months),
  support:String(o.support),supportMode:o.supportMode,supportSP:'',transport:String(o.transportation),transportSP:String(o.coveredTravel),
  salvage:o.salvageMode==='Exchange'?'':String(o.salvage),salvageMode:o.salvageMode,salvageSP:'',command:o.command,
  brief:ContractBoard.missionBriefing(o),planning:ContractBoard.missionPlanning(o),infrastructureTracks:String(o.tracks),infrastructureTransit:String(o.transit),prototypeTransfer:o.trial?.transfer?'eligible':'',prototypePlatform:o.trial?.platform||'',
  militiaUnits:o.militia?.units.join('\n')||'',militiaShare:o.militia?.share?String(o.militia.share):'',militiaMinimum:o.militia?String(o.militia.minimum):'',...o.chain};
}
async function readGlobalContracts(){
 const repo=companyRepo;
 if(!repo){globalContracts=[];globalStatus='Connect GitHub to view global contracts.';if(active==='board')render();return;}
 if(globalBusy)return;
 globalBusy=true;globalStatus='Loading global contracts…';if(active==='board')render();
 try{
  const offers=await repo.listGlobalContracts();
  if(repo!==companyRepo)return;
  globalContractRepo=repo;
  globalContracts=offers.map(sharedTerms).filter(Boolean);
  globalStatus=globalContracts.length?globalContracts.length+' global contracts available.':'No global contracts published yet.';
 }catch(error){globalStatus=error.message;}
 finally{globalBusy=false;if(active==='board')render();}
}
async function publishGlobalContracts(offers,showList){
 const repo=companyRepo;
 if(!repo){notify('Connect GitHub to publish global contracts.');return;}
 if(globalBusy){notify('A global contracts operation is already running.');return;}
 const payload=offers.map(sharedTerms);
 if(payload.some(offer=>!offer)){notify('Enter a contract name and employer before publishing.');return;}
 globalBusy=true;
 globalStatus='Publishing to private GitHub…';
 if(active==='board')render();else notify(globalStatus);
 try{
  await repo.publishGlobalContracts(payload);
  if(repo!==companyRepo)return;
  notify(payload.length===1?'Contract marked global.':payload.length+' global contracts published.');
  if(showList){active='board';contractView='global';}
 }catch(error){globalStatus=error.message;notify(error.message);return;}
 finally{globalBusy=false;if(active==='board')render();}
 if(showList)await readGlobalContracts();
}
function loadGlobalContract(index){
 if(activeContract()){notify('Resolve the active contract before opening a global offer.');return;}
 const contract=companyRepo===globalContractRepo?globalContracts[index]:null;
 if(!contract)return;
 if(!confirm('Load this global contract as the current company’s unsigned draft?'))return;
 const {starting,reputation}=state.contract;
 const chain=contract.chainName||state.contract.chainTempo||Number(state.contract.chainPart)<=1?{}:Object.fromEntries(chainFields.map(key=>[key,state.contract[key]]));
 state.contract={...chain,...contract,starting,reputation};state.draft=null;active='contract';save();render();
 notify('Global contract loaded as a local draft.');
}
function loadOpenSkies(){
 if(activeContract()){notify('Resolve the active contract before opening this scenario.');return;}
 if(!confirm('Load Open the Skies as the current unsigned contract?'))return;
 const {starting,reputation}=state.contract;
 state.contract={starting,reputation,name:'Open the Skies',employer:'Planetary liberation force',action:'Open Landing Corridor',scale:'2',
  brief:'Difficulty: Moderate\nPrimary objective: Disable designated AA and AD assets.\nA planetary liberation force needs a safe DropShip approach.\n\nEnemy support (125 BSP): Heavy Aerospace Defense (19), Light Aerospace Defense (12), Heavy AA Gun Emplacement (17), AA Missile Emplacement (20), Quad ML Turret (16), LRM Carrier – 3055 (27), and Foot Infantry ×2 (14). Excludes defending BattleMechs and scenario objectives.\n\nAdditional objectives: Radar Installation, ECM Installation, Turret Power Generator, and Aerospace Defense Control Center. The GM identifies linked assets before deployment. Destroy or disable the defenses, cut their power, or capture their control center as the scenario permits.'};
 state.draft=null;active='contract';save();render();
}
function boardOffers() {
 const published=state.board.published;
 return published?ContractBoard.fromSeed(published.options,missionCatalog,published.seed):[];
}
function offerCard(o) {
 const e=esc;
 const facts=[
  ['Base pay',fmt.format(o.monthly)+' SP/mo · '+o.base+'%'],
  ['Paid term',o.months+' months · '+o.deployedMonths+' on assignment'],
  ['Employer covers',fmt.format(o.coveredTravel)+' / '+fmt.format(o.grossTravel)+' SP travel'],
  ['Projected base net',fmt.format(o.projectedNet)+' SP'],
  ['Support',ContractBoard.supportText(o)],
  ['Salvage',ContractBoard.salvageText(o)],
  ['Command rights',o.command],
  ['Intensity',o.tracks+' track'+(o.tracks===1?'':'s')]
 ];
 return '<article class="offer"><div class="section-head"><span class="offer-route '+(o.travels?'travel':'')+'">'+(o.travels?'Travel required':'On-world')+'</span><span class="offer-risk">'+o.risk+' risk</span></div>'+
 '<h3>'+e(o.type)+'</h3><p class="offer-employer">' +e(o.employer)+(o.parentFaction?' · '+e(o.parentFaction):'')+' · '+e(o.destination)+'</p><p>'+e(ContractBoard.routeText(o))+'</p>'+
 (o.chain?'<p>'+e(chainTitle(o.chain))+'</p>':'')+'<div class="offer-track"><strong>'+e(o.mission)+'</strong><p>' +e(o.track)+' · '+e(o.terrain)+' · '+e(o.opponent)+(o.opforFaction?' · '+e(o.opforFaction):'')+'</p><p>'+e(o.objective)+'</p><p>'+e(o.condition)+'</p></div>'+
 (o.militia?'<p>'+e(o.militia.units.length+' trainee ’Mechs · Gunnery '+o.militia.gunnery+' / Piloting '+o.militia.piloting+' · '+
  (o.militia.adjustedBV===null?o.militia.share+'% BV reserved':fmt.format(o.militia.adjustedBV)+' BV deducted'))+'</p>':'')+
 (o.trial?'<p>'+e(ContractBoard.prototypePlatform(o.trial.platform))+' · '+e(o.trial.equipment)+' · '+(o.trial.transfer?'Possible ownership transfer':'Return after trial')+'</p>':'')+
 '<dl>'+facts.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+e(value)+'</dd></div>').join('')+'</dl>'+
 '<button data-action="load-offer" data-index="'+o.index+'">Load into contract sheet</button></article>';
}
function renderBoard() {
 const config=state.board.options;
 const offers=boardOffers();
 const published=state.board.published;
 const travel=p=>'<option value="'+p+'"'+(config.traveling===p?' selected':'')+'>'+p+' travel / '+(10-p)+' on-world</option>';
 const scale=config.scale ?? Math.min(100,Math.max(1,Math.trunc(numeric(state.force.scale))||1));
 const stamp=published?'Published board · '+published.options.traveling+' travel / '+(10-published.options.traveling)+' on-world · Scale '+published.options.scale:'No contracts published yet';
 return '<section class="sheet"><div class="section-head"><div><h2>Contract Board</h2><p>Select a mapped system for nearby destinations and estimated travel. Unmapped origins use standard transit. Steiner cadre offers are available in and near Steiner territory.</p></div></div>'+
 '<form id="boardForm"><div class="fields"><label>Current system<input name="system" list="contract-systems" maxlength="80" value="'+esc(config.system||state.contract.location||'')+'" placeholder="Choose a mapped system"></label>'+
 '<datalist id="contract-systems">'+ContractGeography.systems.map(system=>'<option value="'+esc(system.name)+'"></option>').join('')+'</datalist>'+
 '<label>Campaign year<input name="year" type="number" min="3025" max="3067" value="'+(config.year||Math.max(3025,Math.min(3067,Number(campaignMonthDate(state.campaignStart,state.month-1)?.slice(0,4))||3050)))+'" required></label>'+
 '<label>Force Scale<input name="scale" type="number" min="1" max="100" step="1" required value="'+scale+'"></label>'+
 '<label>Travel mix<select name="traveling">'+Array.from({length:9},(_,i)=>travel(i+1)).join('')+'</select></label>'+
 '<label>Training contract faction<select name="faction"><option value="">Local employers</option><option value="steiner"'+(config.faction==='steiner'?' selected':'')+'>House Steiner</option></select></label>'+
 '<label>Offer mix<select name="family"><option value="standard">Standard</option><option value="air-defense"'+(config.family==='air-defense'?' selected':'')+'>Air-defense operations</option></select></label>'+
 '<label>Global minimum scale<input name="minScale" type="number" min="1" max="100" value="'+esc(globalRange.min)+'"></label>'+
 '<label>Global maximum scale<input name="maxScale" type="number" min="1" max="100" value="'+esc(globalRange.max)+'"></label>'+
 '<label>Travel costs<select name="model"><option value="standard">Standard transit rate</option><option value="jumps"'+(config.model==='jumps'?' selected':'')+'>Price by estimated jumps</option></select></label></div>'+
 '<div class="actions board-actions"><button class="primary" type="submit" name="destination" value="local">Generate contracts</button><button type="submit" name="destination" value="global">Generate global contracts</button><button type="button" data-action="open-skies">Load Open the Skies example</button>'+(offers.length?'<button type="button" data-action="export-board">Download board</button>':'')+'</div></form>'+
 '<p class="board-note">Terms use the Mercenaries Contract Steps Table. The generator chooses the offer mix, fictional destinations and scenarios. Jump counts are estimates for campaign planning.</p></section>'+
 '<section class="sheet"><div class="actions"><button type="button" data-action="view-local-contracts" aria-pressed="'+(contractView==='local')+'">Local</button>'+
 '<button type="button" data-action="view-global-contracts" aria-pressed="'+(contractView==='global')+'">Global</button></div></section>'+
 (contractView==='global'?renderGlobalOffers():('<div class="section-head"><h2 id="publishedBoard">'+stamp+'</h2></div>'+
 (offers.length?'<p>Projected base net includes maintenance and uncovered travel for the full paid term. Combat pay, repair costs and salvage vary with play.</p><div class="offer-grid">'+offers.map(offerCard).join('')+'</div>':'')));
}
function renderGlobalOffers(){
 const offers=companyRepo&&companyRepo===globalContractRepo?globalContracts:[];
 return '<section class="sheet"><div class="section-head"><h2>Global contracts</h2><button type="button" data-action="view-global-contracts">Refresh</button></div>'+
  '<p role="status">'+esc(globalStatus)+'</p></section><div class="offer-grid">'+offers.map((offer,index)=>
   '<article class="offer"><h3>'+esc(offer.name)+'</h3><p>'+esc(offer.employer)+' · '+esc(offer.location||'')+' · Scale '+esc(offer.scale||'Unspecified')+'</p>'+
   (chainTitle(offer)?'<p>'+esc(chainTitle(offer))+'</p>':'')+
   (offer.chainCarryover?'<details><summary>Incoming battlefield effects</summary><pre>'+esc(offer.chainCarryover)+'</pre></details>':'')+
   (offer.brief?'<details><summary>Mission briefing</summary><pre>'+esc(offer.brief)+'</pre></details>':'')+
   '<button type="button" data-action="load-global-contract" data-index="'+index+'">Load global contract</button></article>').join('')+'</div>';
}
function downloadFile(name,type,content) {
 const url=URL.createObjectURL(new Blob([content],{type}));
 const a=document.createElement('a');
 a.href=url;a.download=name;a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportBoard() {
 const offers=boardOffers();
 if(!offers.length)return;
 const configuration=state.board.published.options;
 const intro='# Mercenary contract offers\n\nScale '+configuration.scale+' · '+configuration.traveling+' travel / '+(10-configuration.traveling)+' on-world\n\n';
 const body=offers.map(o=>'## '+o.index+'. '+o.type+'\n'+ContractBoard.summary(o).map(line=>'- '+line).join('\n')).join('\n\n');
 downloadFile('mercenary-contract-board.md','text/markdown;charset=utf-8',intro+body+'\n');
 notify('Downloaded ten contract offers.');
}
function loadOffer(index) {
 if(activeContract()){notify('Resolve the active contract before selecting another offer.');return;}
 const o=boardOffers().find(offer=>offer.index===index);
 if(!o)return;
 const id=state.board.published.seed+'-'+o.index;
 if(state.history.some(entry=>entry.offerId===id)){notify('This offer is already in MSRB History.');return;}
 const existing=Object.entries(state.contract).some(([key,value])=>!['starting','reputation'].includes(key)&&value!=='');
 if(existing&&!confirm('Replace the current contract terms with this offer? The roster, ledger, and starting balances will stay as they are.')) return;
 const terms=offerTerms(o);
 const handoff=Number(state.contract.chainPart)>1&&!state.contract.chainTempo;
 for(const key of chainFields)if(handoff)delete terms[key];else terms[key]=o.chain?.[key]||'';
 state.contract={...state.contract,...terms};
 state.draft={id,base:{...o.steps},steps:{...o.steps},scale:o.scale,grossTravel:o.grossTravel,travels:o.travels};
 active='contract';save();render();notify('Offer loaded. Negotiate the terms, then sign to log it.');
 BattlefieldSupport.beginOffer({id,name:state.contract.name,months:o.months,scale:o.scale});
}
$('#panel').addEventListener('submit',event=>{
 if(Infrastructure.act(event))return;
 const dilemma=event.target.dataset.dilemmaDecision;
 if(dilemma){
  event.preventDefault();
  const entry=activeContract();
  if(!entry?.twist?.revealed.includes(dilemma))return;
  const twist=entry.twist;
  const data=new FormData(event.target);
  const next=MissionObjectives.restoreTwist({...twist,decisions:{...twist.decisions,[dilemma]:{choice:data.get('choice'),notes:data.get('notes')}}});
  if(!next?.decisions[dilemma])return;
  entry.twist=next;save();render();focusMissionTwist(entry);return;
 }
 const {missionGoal:tier}=event.target.dataset;
 if(tier){
  event.preventDefault();
  const entry=activeContract();
  const mission=entry?.objectives,slot=Number(event.target.dataset.objectiveSlot);
  const current=tier==='primary'?mission?.primary:mission?.secondaries[slot];
  if(!current)return;
  const data=new FormData(event.target);
  const parameters=Object.fromEntries(MissionObjectives.fields.map(([name])=>[name,data.get(name)]));
  const goal={...current,condition:data.get('condition'),status:data.get('status'),notes:data.get('notes'),parameters};
  const next={...mission,secondaries:[...mission.secondaries]};
  if(tier==='primary')next.primary=goal;
  else next.secondaries[slot]=goal;
  entry.objectives=MissionObjectives.restore(next);
  save();render();document.querySelector('form[data-mission-goal="'+tier+'"][data-objective-slot="'+slot+'"] button')?.focus();return;
 }
 if(event.target.id==='spTransactionForm'){
  event.preventDefault();
  const status=event.target.querySelector('[role="status"]');
  if(state.ledger.length>=1000){status.textContent='The ledger has reached 1,000 rows.';return;}
  const row=spTransaction(new FormData(event.target));
  if(!row){status.textContent='Choose an available transaction type and enter a whole SP amount greater than zero.';return;}
  state.ledger.push(row);
  save();render();$('#spTransactionForm').closest('details').querySelector('summary').focus();notify(row.event+' recorded in the financial ledger.');
  return;
 }
 if(event.target.id==='formationForm'){
  event.preventDefault();
  const name=new FormData(event.target).get('name').trim();
  if(!name||state.formations.length>=1000)return;
  state.formations.push({id:crypto.randomUUID(),name});save();render();return;
 }
 if(event.target.id!=='boardForm')return;
 event.preventDefault();
 const data=Object.fromEntries(new FormData(event.target));
 if(event.submitter?.value==='global'){
  const min=Number(data.minScale),max=Number(data.maxScale);
  if(!Number.isInteger(min)||!Number.isInteger(max)||min<1||max>100||min>max){notify('Enter a global scale range from 1 to 100 with minimum at or below maximum.');return;}
  globalRange={min:String(min),max:String(max)};
  const options=ContractBoard.settings(data);
  const offers=ContractBoard.fromSeed(options,missionCatalog,Math.floor(Math.random()*4294967296));
  publishGlobalContracts(offers.map(offerTerms),true);return;
 }
 if(state.board.published&&!confirm('Replace the ten local offers currently on the board?'))return;
 const {minScale,maxScale,...local}=data;
 const options=ContractBoard.settings(local);
 contractView='local';
 state.board={options,published:{options,seed:Math.floor(Math.random()*4294967296)}};
 save();render();$('#publishedBoard')?.scrollIntoView({block:'nearest'});
 notify('Published ten contracts on this device.');
});


document.querySelector('.metrics').addEventListener('click',event=>{
 const shortcut=event.target.closest('[data-sheet]');
 if(!shortcut) return;
 active=shortcut.dataset.sheet;render();
 const target=shortcut.dataset.field;
 const control=target==='roster' ? $('[data-action="add-pilot"]') : $('[data-group="'+active+'"][data-key="'+target+'"]');
 control?.focus();
 control?.scrollIntoView({block:'center'});
});


const syncConfigKey='mercenaries-github-config-v1';
const githubKey='mercenaries-github-key-v1';
let pendingSave;
let openAfterConnect=false;
const previousCompanyKey='mercenaries-previous-company-v1';
let syncConfig={repository:'',auto:true,remote:null};
try {syncConfig={...syncConfig,...JSON.parse(localStorage.getItem(syncConfigKey)||'{}')};} catch {}
let companyRepo;
let syncTimer;
let syncBusy=false;
let syncBlocked=false;
function syncStatus(message) {for(const id of ['syncStatus','companyDialogStatus','githubStatus'])$('#'+id).textContent=message;}
function storeSyncConfig() {
 try {localStorage.setItem(syncConfigKey,JSON.stringify(syncConfig));}catch {}
}
function syncBase(path) {
 const base=syncConfig.remote;
 return base&&base.repoId===companyRepo?.id&&base.path===path?base:null;
}
function detachCompany() {
 clearTimeout(syncTimer);
 syncConfig.remote=null;syncBlocked=false;storeSyncConfig();
}
function keepPreviousCompany() {
 try {localStorage.setItem(previousCompanyKey,JSON.stringify(state));}catch {}
}
function historyImportStatus(company){
 const count=company.history.length;
 return count?'MSRB History: '+count+' contract '+(count===1?'record':'records')+' loaded.':'MSRB History: no contract records in this backup.';
}
function showCompanyDialog() {
 $('#companyDialog').showModal();
 showRemoteCompanies();
}
async function showRemoteCompanies() {
 const list=$('#remoteCompanies');
 list.replaceChildren();
 const repo=companyRepo;
 if(!repo){list.textContent='Connect GitHub to see saved companies.';return;}
 list.textContent='Looking for GitHub companies…';
 try {
  const rows=await repo.list();
  if(repo!==companyRepo||!$('#companyDialog').open)return;
  if(!rows.length){list.textContent='No XML companies yet. Close this panel and use Save to create one.';return;}
  list.replaceChildren();
  for(const row of rows){
   const backup=document.createElement('details');
   const title=document.createElement('summary');
   title.textContent=row.name+(syncBase(row.path)?' · Current':'');
   const actions=document.createElement('div');
   actions.className='actions';
   for(const [action,label] of Object.entries({open:'Open',overwrite:'Overwrite with current company',duplicate:'Duplicate',rename:'Rename',delete:'Delete'})){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label;
    button.addEventListener('click',()=>action==='open'?loadRemoteCompany(row.path):manageCompanyBackup(action,row));
    actions.append(button);
   }
   backup.append(title,actions);
   list.append(backup);
  }
 }catch(error){if(repo===companyRepo){list.textContent='Could not list GitHub companies.';syncStatus(error.message);}}
}
async function manageCompanyBackup(action,row){
 const repo=companyRepo;
 if(!repo||syncBusy){syncStatus('Wait for the current GitHub operation to finish.');return;}
 let destination;
 if(action==='rename'||action==='duplicate'){
  const answer=prompt(action==='rename'?'New backup name':'Name for the duplicate',action==='rename'?row.name:row.name+' - copy');
  if(answer===null)return;
  const name=cleanSaveName(answer);
  if(!name){syncStatus('Enter a backup name.');return;}
  destination='companies/'+name+'/company.xml';
  if(destination===row.path){syncStatus('Choose a different backup name.');return;}
 }
 if(action==='delete'&&!confirm('Delete the GitHub backup “'+row.name+'”? The local company will stay on this device.'))return;
 if(action==='overwrite'&&!confirm('Replace “'+row.name+'” with the current local company and link future saves to that backup?'))return;
 clearTimeout(syncTimer);syncBusy=true;
 try{
  syncStatus('Updating GitHub backup…');
  const result=await repo.manage(action,row,destination,action==='overwrite'?CompanyXML.write(state):undefined);
  if(repo===companyRepo){
   const base=syncBase(row.path);
   if(action==='delete'&&base)detachCompany();
   if(action==='rename'&&base){syncConfig.remote={...base,path:destination};storeSyncConfig();}
   if(action==='overwrite'){
    syncConfig.remote=result;delete syncConfig.pendingPath;syncBlocked=false;storeSyncConfig();
   }
  }
  syncStatus({delete:'GitHub backup deleted.',rename:'GitHub backup renamed.',duplicate:'GitHub backup duplicated.',overwrite:'GitHub backup overwritten and linked.'}[action]);
 }catch(error){syncStatus(error.message);}
 finally{syncBusy=false;showRemoteCompanies();scheduleCompanySync();}
}
function startCompany(){
 if(syncBusy){syncStatus('Wait for the current GitHub operation to finish.');return;}
 const name=prompt('Name of the new mercenary company');
 if(name===null||!name.trim())return;
 if(!confirm('Start “'+name.trim().slice(0,120)+'”? The current company will be kept as the previous local copy.'))return;
 keepPreviousCompany();
 delete syncConfig.pendingPath;detachCompany();
 state=fresh();state.force.name=name.trim().slice(0,120);active='mechs';
 save(false);render();$('#companyDialog').close();
 syncStatus('New company started locally. Use Save to back it up to GitHub.');
}
async function loadRemoteCompany(path) {
 if(syncBusy||!companyRepo)return;
 const repo=companyRepo;
 const before=JSON.stringify(state);
 if(!confirm('Load this GitHub company on this device? Your current company will be available as a previous local copy.'))return;
 clearTimeout(syncTimer);syncBusy=true;
 try{
  await repo.verify();
  const file=await repo.read(path);
  if(!file)throw Error('This company was removed from GitHub.');
  const next=validated(CompanyXML.read(file.bytes));
  const hash=await CompanyXML.hash(file.bytes);
  if(repo!==companyRepo||before!==JSON.stringify(state))throw Error('Local changes arrived during Load. Try again when you finish editing.');
  keepPreviousCompany();
  state=next;if(next.history.length)active='history';syncConfig.remote={repoId:repo.id,path,sha:file.sha,hash};syncBlocked=false;storeSyncConfig();
  save(false);render();$('#companyDialog').close();
  syncStatus('Loaded from private GitHub. '+historyImportStatus(next));
 }catch(error){syncStatus(error.message);}
 finally{syncBusy=false;}
}
function scheduleCompanySync() {
 clearTimeout(syncTimer);
 if(!companyRepo||!syncConfig.auto||!syncConfig.remote||syncBlocked)return;
 syncTimer=setTimeout(()=>syncCompany(false),1600);
}
async function syncCompany(manual,saveAs) {
 if(!companyRepo){if(manual){pendingSave=()=>syncCompany(true,saveAs);showGitHubDialog();}return;}
 if(syncBusy){if(manual)syncStatus('A company sync is already in progress.');else scheduleCompanySync();return;}
 if(!manual&&(!syncConfig.auto||!syncConfig.remote||syncBlocked||navigator.onLine===false))return;
 if(!saveAs&&syncConfig.remote&&syncConfig.remote.repoId!==companyRepo.id){
  if(manual){syncStatus('This company is linked to a different repository. Use Save as to create a copy here.');}
  return;
 }
 const repo=companyRepo;
 const prior=syncConfig.remote;
 const base=saveAs?null:prior;
 let path=base?.path;
 if(!path&&manual){
  if(!state.force.name?.trim()){syncStatus('Enter a Force name before saving a new company to GitHub.');return;}
  const name=saveAs||defaultSaveName();
  path='companies/'+name+'/company.xml';
 }
 if(!path)return;
 const captured=JSON.stringify(state);
 syncBusy=true;
 if(manual)syncStatus('Syncing company XML…');
 try {
  const result=await repo.exchange(base,path,CompanyXML.write(JSON.parse(captured)),manual);
  if(repo!==companyRepo||syncConfig.remote!==prior)throw Error('Connection changed during sync. Local edits are safe.');
  if(result.pull){
   if(JSON.stringify(state)!==captured)throw Error('Edits arrived during sync. Your local changes were kept.');
   const next=validated(CompanyXML.read(result.pull));
   keepPreviousCompany();state=next;save(false);render();
  }
  syncConfig.remote=result.remote;delete syncConfig.pendingPath;syncBlocked=false;storeSyncConfig();
  syncStatus(result.pull?'Loaded newer company from GitHub.':'Saved '+path.split('/')[1]+' to GitHub.');
 }catch(error){
  if(error.conflict||[401,403,409,422].includes(error.status))syncBlocked=true;
  syncStatus(error.conflict&&!base?'That save name is already in use. Use Save as to choose another.':error.message||'GitHub sync failed. Your local edits are safe.');
 }finally{
  syncBusy=false;
  if(JSON.stringify(state)!==captured&&!syncBlocked)scheduleCompanySync();
 }
}
function cleanSaveName(name){
 return name.trim().replace(/[\/\\\p{Cc}]/gu,'-').slice(0,120).replace(/^\.+|\.+$/g,'').trim();
}
function defaultSaveName(){
 return cleanSaveName((state.force.name?.trim()||'Mercenary company').slice(0,100)+' - '+localDate());
}
function updateConnection(){
 $('#githubConnection').textContent=companyRepo?'GitHub connected':'Connect GitHub';
 $('#githubConnection').setAttribute('aria-label',companyRepo?'GitHub connected. Manage connection':'Connect GitHub');
 $('#companyConnect').hidden=Boolean(companyRepo);
 $('#githubConnected').hidden=!companyRepo;
 $('#companyOpenConnect').hidden=Boolean(companyRepo);
 $('#githubRepository').textContent=companyRepo?.name||'';
 $('#companyAuto').checked=syncConfig.auto;
 window.dispatchEvent(new Event('company-repository-changed'));
}
function showGitHubDialog(){
 $('#companyRepo').value=syncConfig.repository;
 if($('#companyDialog').open)$('#companyDialog').close();
 if(!$('#githubDialog').open)$('#githubDialog').showModal();
}
function forgetConnection(message){
 companyRepo=undefined;
 clearTimeout(syncTimer);
 try{localStorage.removeItem(githubKey);}catch{}
 updateConnection();
 showRemoteCompanies();
 syncStatus(message);
}
async function connectCompany(repository,key){
 const repo=new PrivateCompanyRepository(repository,key);
 await repo.verify();
 repo.onUnauthorized=()=>{if(companyRepo===repo)forgetConnection('GitHub rejected the saved key. Connect again.');};
 companyRepo=repo;
 syncConfig.repository=repo.name;syncConfig.identity={id:repo.id,branch:repo.branch};syncBlocked=false;storeSyncConfig();
 updateConnection();
 syncStatus('Connected to '+repo.name+'.');
 showRemoteCompanies();
 scheduleCompanySync();
}
$('#companyConnect').addEventListener('submit',async event=>{
 event.preventDefault();
 const input=$('#companyToken'),button=$('#connectCompany');
 if(button.disabled)return;
 button.disabled=true;
 const key=input.value.trim();
 input.value='';
 try{
  await connectCompany($('#companyRepo').value,key);
  try{localStorage.setItem(githubKey,key);}catch{syncStatus('Connected. This browser could not remember the key.');}
  $('#githubDialog').close();
  const save=pendingSave;pendingSave=undefined;
  if(save)save();
  else if(openAfterConnect){openAfterConnect=false;showCompanyDialog();}
 }catch(error){syncStatus(error.message);}
 finally{button.disabled=false;}
});
$('#githubDialog').addEventListener('close',()=>{if(!companyRepo){pendingSave=undefined;openAfterConnect=false;}});
$('#githubConnection').addEventListener('click',showGitHubDialog);
$('#companyOpenConnect').addEventListener('click',()=>{openAfterConnect=true;showGitHubDialog();});
$('#companyAuto').addEventListener('change',event=>{
 syncConfig.auto=event.target.checked;storeSyncConfig();
 if(syncConfig.auto)scheduleCompanySync();else clearTimeout(syncTimer);
});
$('#companyLoad').addEventListener('click',showCompanyDialog);
$('#companyNew').addEventListener('click',startCompany);
$('#companySave').addEventListener('click',()=>syncCompany(true));
$('#companySaveAs').addEventListener('click',()=>{
 $('#saveMenu').open=false;
 $('#saveAsName').value=defaultSaveName();$('#saveAsDialog').showModal();
});
$('#saveAsForm').addEventListener('submit',event=>{
 event.preventDefault();
 const name=cleanSaveName($('#saveAsName').value);
 if(!name)return;
 $('#saveAsDialog').close();
 syncCompany(true,name);
});
$('#companyDisconnect').addEventListener('click',()=>forgetConnection('GitHub disconnected. The local company is still available.'));
async function restoreGitHub(){
 let key;
 const button=$('#connectCompany');
 try{
  key=localStorage.getItem(githubKey);
  if(!key||!syncConfig.repository)return;
  button.disabled=true;
  $('#githubConnection').textContent='Checking GitHub…';
  const identity=syncConfig.identity;
  if(identity?.id&&identity.branch&&!companyRepo){
   const remembered=new PrivateCompanyRepository(syncConfig.repository,key);
   remembered.id=identity.id;remembered.branch=identity.branch;
   remembered.onUnauthorized=()=>{if(companyRepo===remembered)forgetConnection('GitHub rejected the saved key. Connect again.');};
   companyRepo=remembered;updateConnection();syncStatus('Using remembered GitHub connection.');
   try{await remembered.verify();}catch(error){if(error.status===401)throw error;syncStatus('GitHub could not be reached. Your connection is remembered.');return;}
   scheduleCompanySync();
  }else await connectCompany(syncConfig.repository,key);
 }catch(error){
  if(error.status===401)forgetConnection('GitHub rejected the saved key. Connect again.');
  else{updateConnection();syncStatus('Could not verify the remembered GitHub connection. Try reconnecting.');}
 }finally{button.disabled=false;}
}
$('#companyUnlink').addEventListener('click',()=>{
 if(!confirm('Unlink this local company? A later Save creates a separate file.'))return;
 detachCompany();delete syncConfig.pendingPath;storeSyncConfig();syncStatus('Local company unlinked.');
});
function xmlDocumentation(){
 return {documented:true,bsp:BattlefieldSupport.exportAssetIds(),spa:SpecialPilotAbilities.catalog.map(ability=>ability.id+' = '+ability.name)};
}
$('#companyXmlExport').addEventListener('click',()=>{
 try {downloadFile('mercenaries-company.xml','application/xml',CompanyXML.write(state,xmlDocumentation()));}
 catch(error){syncStatus(error.message);}
});
$('#companyPrevious').addEventListener('click',()=>{
 try {
  const previous=localStorage.getItem(previousCompanyKey);
  if(!previous)throw Error('No previous local company is available.');
  downloadFile('previous-mercenary-company.xml','application/xml',CompanyXML.write(validated(JSON.parse(previous)),xmlDocumentation()));
 }catch(error){syncStatus(error.message);}
});
$('#companyXmlImport').addEventListener('change',async event=>{
 const file=event.target.files?.[0];
 if(!file)return;
 try{
  if(syncBusy)throw Error('Wait for company sync to finish before opening a backup.');
  const isJson=/\.json$/i.test(file.name);
  if(file.size>(isJson?25_000_000:CompanyXML.MAX_BYTES))throw Error('The backup file is too large.');
  const loaded=validated(isJson?JSON.parse(await file.text()):CompanyXML.read(new Uint8Array(await file.arrayBuffer())));
  if(syncBusy)throw Error('Wait for company sync to finish before opening a backup.');
  if(!confirm('Open this backup on this device? Your current company will be available as a previous local copy.'))return;
  keepPreviousCompany();detachCompany();delete syncConfig.pendingPath;storeSyncConfig();
  state=loaded;if(loaded.history.length)active='history';save(false);render();$('#companyDialog').close();syncStatus('Local company backup opened. '+historyImportStatus(loaded));
 }catch(error){syncStatus(error.message);}
 finally{event.target.value='';}
});
window.addEventListener('online',()=>companyRepo?scheduleCompanySync():restoreGitHub());
window.addEventListener('focus',scheduleCompanySync);
window.setInterval(()=>{if(!document.hidden)syncCompany(false);},60000);

render();
restoreGitHub();
BattlefieldSupport.listen(render);
