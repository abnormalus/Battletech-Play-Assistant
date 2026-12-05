const MissionObjectives=(()=>{
 const definitions=[
  ["P001","Assault","Destroy enemy force","Destroy or force the withdrawal of the opposing force."],
  ["P002","Assault","Destroy command unit","Eliminate a designated enemy command unit."],
  ["P003","Assault","Destroy heavy assets","Destroy designated heavy or assault units."],
  ["P004","Assault","Destroy industrial facility","Destroy designated industrial buildings."],
  ["P005","Assault","Destroy military installation","Destroy designated military buildings."],
  ["P006","Assault","Destroy hardened installation","Destroy a fortified or hardened structure."],
  ["P007","Assault","Destroy communications array","Eliminate enemy communications infrastructure."],
  ["P008","Assault","Destroy power infrastructure","Destroy designated generators or power facilities."],
  ["P009","Assault","Destroy supply depot","Destroy designated ammunition, fuel or supply storage."],
  ["P010","Assault","Neutralize air defenses","Destroy designated anti-aircraft emplacements."],
  ["P011","Assault","Neutralize artillery","Destroy enemy artillery assets or their control facility."],
  ["P012","Assault","Neutralize fortifications","Destroy designated turrets, bunkers or defensive emplacements."],
  ["P013","Assault","Cripple enemy force","Inflict a specified percentage of enemy force losses."],
  ["P014","Assault","Break enemy morale","Force the opposing force to withdraw."],
  ["P015","Assault","Assassinate HVT","Locate and eliminate a designated high-value target."],
  ["P016","Capture","Capture industrial facility","Secure a designated industrial facility intact."],
  ["P017","Capture","Capture military installation","Secure a designated military installation intact."],
  ["P018","Capture","Capture fortified position","Remove enemy control of a fortified position."],
  ["P019","Capture","Capture communications array","Secure communications infrastructure intact."],
  ["P020","Capture","Capture landing zone","Secure a designated DropShip landing area."],
  ["P021","Capture","Capture spaceport","Secure designated spaceport facilities."],
  ["P022","Capture","Capture supply depot","Secure enemy supplies without destroying them."],
  ["P023","Capture","Capture bridge","Secure a designated crossing intact."],
  ["P024","Capture","Capture strategic crossroads","Secure a road junction or transportation hub."],
  ["P025","Capture","Capture high ground","Secure a designated hill or ridgeline."],
  ["P026","Capture","Capture multiple locations","Secure a specified number of objective locations."],
  ["P027","Capture","Capture enemy command personnel","Locate and take designated personnel prisoner."],
  ["P028","Capture","Establish beachhead","Secure an area for follow-on friendly forces."],
  ["P029","Capture","Capture enemy equipment","Secure a designated vehicle, BattleMech or other asset."],
  ["P030","Recovery","Recover intelligence","Locate and extract intelligence from a suspected objective site."],
  ["P031","Recovery","Recover prototype weapon","Locate and extract experimental weaponry."],
  ["P032","Recovery","Recover prototype technology","Locate and extract experimental equipment."],
  ["P033","Recovery","Recover prototype BattleMech","Secure and evacuate a prototype BattleMech."],
  ["P034","Recovery","Recover prototype vehicle","Secure and evacuate a prototype vehicle."],
  ["P035","Recovery","Extract HVT","Locate and evacuate designated personnel."],
  ["P036","Recovery","Rescue hostages","Locate, secure and evacuate captured personnel."],
  ["P037","Recovery","Rescue downed pilot","Locate and evacuate a stranded pilot."],
  ["P038","Recovery","Recover stranded personnel","Locate and evacuate friendly personnel."],
  ["P039","Recovery","Recover Lostech","Locate and extract recovered Star League technology."],
  ["P040","Recovery","Recover battlefield salvage","Secure and extract designated battlefield wreckage."],
  ["P041","Recovery","Recover research samples","Locate and extract scientific materials."],
  ["P042","Recovery","Recover encrypted data","Locate and extract designated data storage equipment."],
  ["P043","Recovery","Recover industrial machinery","Locate and extract designated heavy machinery."],
  ["P044","Recovery","Recover stolen property","Locate and extract stolen employer assets."],
  ["P045","Recovery","Competitive recovery","Recover an objective before a competing force can extract it."],
  ["P046","Recovery","Recover multiple caches","Locate and extract a specified number of separate assets."],
  ["P047","Defense","Defend industrial facility","Prevent destruction or capture of the facility."],
  ["P048","Defense","Defend military installation","Prevent destruction or capture of the installation."],
  ["P049","Defense","Defend fortified position","Retain control of a defensive position."],
  ["P050","Defense","Defend civilian settlement","Protect designated civilian buildings."],
  ["P051","Defense","Defend landing zone","Keep a landing zone available for friendly use."],
  ["P052","Defense","Defend spaceport","Prevent enemy capture or destruction of spaceport facilities."],
  ["P053","Defense","Defend convoy","Protect a moving friendly convoy."],
  ["P054","Defense","Defend HVT","Prevent elimination or capture of designated personnel."],
  ["P055","Defense","Defend supply depot","Preserve designated supply assets."],
  ["P056","Defense","Defend infrastructure","Preserve designated bridges, generators or communications facilities."],
  ["P057","Defense","Defend repair operation","Protect friendly repair or engineering personnel."],
  ["P058","Defense","Hold until relieved","Maintain control until friendly reinforcements arrive."],
  ["P059","Defense","Delay enemy advance","Prevent enemy forces from reaching a designated area before a deadline."],
  ["P060","Defense","Prevent breakthrough","Prevent enemy units from exiting through a designated map edge."],
  ["P061","Defense","Defend multiple locations","Retain control of a specified number of objective locations."],
  ["P062","Defense","Protect evacuation","Prevent enemy interference with an ongoing evacuation."],
  ["P063","Escort","Escort supply convoy","Deliver designated supply vehicles to their destination."],
  ["P064","Escort","Escort military convoy","Deliver designated military vehicles to their destination."],
  ["P065","Escort","Escort civilian convoy","Deliver designated civilian vehicles to safety."],
  ["P066","Escort","Escort HVT","Deliver designated personnel to their destination."],
  ["P067","Escort","Escort engineering team","Deliver engineers to a designated location."],
  ["P068","Escort","Deliver supplies","Transport designated supplies to a friendly position."],
  ["P069","Escort","Deliver reinforcements","Transport friendly personnel to a designated location."],
  ["P070","Escort","Break through enemy lines","Exit a specified portion of the friendly force through a designated edge."],
  ["P071","Escort","Fighting withdrawal","Withdraw a specified portion of the friendly force successfully."],
  ["P072","Escort","Evacuate installation","Evacuate personnel or equipment from a threatened facility."],
  ["P073","Escort","Relieve besieged position","Reach and secure an isolated friendly position."],
  ["P074","Escort","Establish supply corridor","Secure a route between designated locations."],
  ["P075","Escort","Transport sensitive cargo","Deliver valuable or fragile cargo intact."],
  ["P076","Reconnaissance","Reconnaissance in force","Identify designated enemy forces and withdraw."],
  ["P077","Reconnaissance","Locate enemy headquarters","Discover a concealed command facility."],
  ["P078","Reconnaissance","Locate hidden installation","Identify a concealed enemy facility."],
  ["P079","Reconnaissance","Survey defensive positions","Identify designated enemy emplacements."],
  ["P080","Reconnaissance","Locate enemy reserves","Discover designated concealed enemy units."],
  ["P081","Reconnaissance","Reconnoiter multiple sites","Investigate a specified number of potential objective locations."],
  ["P082","Reconnaissance","Identify enemy technology","Identify designated enemy equipment or experimental units."],
  ["P083","Reconnaissance","Investigate abandoned facility","Determine what is present at a designated installation."],
  ["P084","Reconnaissance","Locate missing convoy","Discover the location and condition of a missing convoy."],
  ["P085","Reconnaissance","Verify intelligence","Confirm or disprove supplied intelligence and withdraw."],
  ["P086","Reconnaissance","Establish observation position","Reach and maintain a designated observation position."],
  ["P087","Interdiction","Ambush supply convoy","Destroy or capture designated enemy supply vehicles."],
  ["P088","Interdiction","Intercept HVT","Prevent designated personnel from escaping."],
  ["P089","Interdiction","Intercept military convoy","Prevent designated military assets from reaching their destination."],
  ["P090","Interdiction","Prevent enemy evacuation","Prevent enemy personnel or assets from escaping."],
  ["P091","Interdiction","Disrupt reinforcement route","Prevent designated reinforcements from reaching their destination."],
  ["P092","Interdiction","Sever supply lines","Destroy or capture designated logistics assets."],
  ["P093","Interdiction","Diversionary assault","Occupy enemy forces for a specified duration."],
  ["P094","Interdiction","Disrupt enemy repair operations","Destroy or drive off enemy repair assets."],
  ["P095","Interdiction","Deny landing zone","Prevent enemy use of a designated landing area."],
  ["P096","Interdiction","Deny strategic terrain","Prevent enemy occupation of designated locations."],
  ["P097","Interdiction","Intercept stolen prototype","Recover a prototype before enemy forces can evacuate it."],
  ["P098","Interdiction","Prevent demolition","Stop enemy forces from destroying designated infrastructure."],
  ["P099","Interdiction","Sabotage facility","Disable a designated installation without necessarily destroying it."],
  ["P100","Interdiction","Force premature evacuation","Compel enemy personnel to abandon a designated installation."],
  ["S001","Combat","Eliminate enemy commander","Destroy or capture the enemy command unit."],
  ["S002","Combat","Eliminate assault unit","Destroy a designated enemy assault unit."],
  ["S003","Combat","Eliminate heavy unit","Destroy a designated enemy heavy unit."],
  ["S004","Combat","Eliminate reconnaissance unit","Destroy designated enemy scouting assets."],
  ["S005","Combat","Eliminate fire support","Destroy designated indirect-fire assets."],
  ["S006","Combat","Eliminate enemy artillery","Neutralize designated artillery assets."],
  ["S007","Combat","Eliminate enemy armor","Destroy a specified number of combat vehicles."],
  ["S008","Combat","Eliminate enemy air support","Neutralize designated enemy air assets."],
  ["S009","Combat","Destroy defensive emplacements","Destroy a specified number of turrets or bunkers."],
  ["S010","Combat","Inflict additional casualties","Destroy a specified percentage of the opposing force."],
  ["S011","Combat","Prevent enemy retreat","Prevent designated enemy units from escaping."],
  ["S012","Combat","Force enemy surrender","Obtain the surrender of designated enemy units."],
  ["S013","Combat","Prevent enemy reinforcement","Destroy or intercept designated reinforcement units."],
  ["S014","Combat","Capture enemy pilot","Capture a designated enemy pilot or ejected crew member."],
  ["S015","Combat","Destroy enemy transport","Neutralize designated enemy transport vehicles."],
  ["S016","Intelligence and recovery","Recover secondary intelligence","Locate and extract additional intelligence."],
  ["S017","Intelligence and recovery","Recover enemy battle plans","Retrieve enemy operational documents."],
  ["S018","Intelligence and recovery","Recover encryption equipment","Extract designated communications equipment."],
  ["S019","Intelligence and recovery","Recover prototype component","Extract an experimental component."],
  ["S020","Intelligence and recovery","Recover research records","Secure designated scientific records."],
  ["S021","Intelligence and recovery","Recover enemy identification records","Retrieve enemy personnel or unit records."],
  ["S022","Intelligence and recovery","Recover supply manifests","Secure enemy logistics documentation."],
  ["S023","Intelligence and recovery","Recover navigation data","Extract designated navigation records."],
  ["S024","Intelligence and recovery","Recover valuable cargo","Secure additional material assets."],
  ["S025","Intelligence and recovery","Recover ammunition cache","Secure designated ammunition supplies."],
  ["S026","Intelligence and recovery","Recover medical supplies","Secure designated medical equipment."],
  ["S027","Intelligence and recovery","Recover spare parts","Secure designated repair components."],
  ["S028","Intelligence and recovery","Recover Lostech component","Locate and extract a valuable technological component."],
  ["S029","Intelligence and recovery","Recover disabled vehicle","Secure designated disabled equipment."],
  ["S030","Intelligence and recovery","Recover disabled BattleMech","Secure designated BattleMech salvage."],
  ["S031","Intelligence and recovery","Rescue additional personnel","Locate and evacuate additional friendly personnel."],
  ["S032","Intelligence and recovery","Rescue civilian personnel","Locate and evacuate designated civilians."],
  ["S033","Intelligence and recovery","Capture intelligence officer","Locate and capture an enemy intelligence officer."],
  ["S034","Intelligence and recovery","Investigate all suspected locations","Search every designated intelligence marker."],
  ["S035","Intelligence and recovery","Identify enemy technology","Identify a designated enemy technological asset."],
  ["S036","Destruction","Destroy communications tower","Eliminate a designated communications structure."],
  ["S037","Destruction","Destroy secondary facility","Destroy an additional designated building."],
  ["S038","Destruction","Destroy ammunition depot","Destroy designated enemy ammunition supplies."],
  ["S039","Destruction","Destroy fuel depot","Destroy designated enemy fuel supplies."],
  ["S040","Destruction","Destroy repair facility","Eliminate designated enemy repair infrastructure."],
  ["S041","Destruction","Destroy power generator","Eliminate designated power infrastructure."],
  ["S042","Destruction","Destroy radar installation","Destroy designated detection infrastructure."],
  ["S043","Destruction","Destroy anti-aircraft emplacement","Neutralize designated air defenses."],
  ["S044","Destruction","Destroy bridge","Destroy a designated crossing."],
  ["S045","Destruction","Destroy enemy supplies","Eliminate designated logistics assets."],
  ["S046","Destruction","Disable security infrastructure","Disable designated security installations."],
  ["S047","Destruction","Destroy enemy records","Prevent recovery of designated records by enemy forces."],
  ["S048","Destruction","Deny enemy salvage","Prevent recovery of designated enemy equipment."],
  ["S049","Destruction","Disable secondary installation","Disable a designated facility."],
  ["S050","Destruction","Disrupt enemy communications","Eliminate designated communications assets."],
  ["S051","Preservation","Preserve civilian buildings","Avoid destruction of designated civilian structures."],
  ["S052","Preservation","Preserve industrial infrastructure","Keep designated industrial buildings intact."],
  ["S053","Preservation","Preserve military infrastructure","Keep designated military buildings intact."],
  ["S054","Preservation","Preserve bridge","Keep a designated bridge intact."],
  ["S055","Preservation","Preserve power infrastructure","Keep designated power facilities intact."],
  ["S056","Preservation","Preserve communications infrastructure","Keep designated communications facilities intact."],
  ["S057","Preservation","Protect employer-provided vehicle","Return a designated employer-provided vehicle intact."],
  ["S058","Preservation","Protect employer-provided equipment","Preserve designated mission equipment."],
  ["S059","Preservation","Protect friendly infantry","Prevent destruction of designated friendly infantry units."],
  ["S060","Preservation","Protect friendly battle armor","Prevent destruction of designated friendly BA units."],
  ["S061","Preservation","Protect engineering personnel","Prevent loss of designated engineering units."],
  ["S062","Preservation","Protect additional HVT","Prevent loss or capture of additional personnel."],
  ["S063","Preservation","Minimize collateral damage","Remain below a specified collateral damage threshold."],
  ["S064","Preservation","Preserve captured equipment","Recover designated enemy equipment in operational condition."],
  ["S065","Preservation","Preserve prototype condition","Recover a prototype without significant damage."],
  ["S066","Territorial","Secure high ground","Control a designated elevated position."],
  ["S067","Territorial","Secure crossroads","Control a designated road junction."],
  ["S068","Territorial","Secure secondary landing zone","Control an additional landing area."],
  ["S069","Territorial","Secure extraction route","Maintain control of a designated withdrawal route."],
  ["S070","Territorial","Secure secondary facility","Capture an additional designated building."],
  ["S071","Territorial","Secure bridge","Control a designated crossing."],
  ["S072","Territorial","Secure observation position","Occupy a designated observation location."],
  ["S073","Territorial","Clear enemy positions","Remove enemy units from a designated area."],
  ["S074","Territorial","Hold forward position","Retain control of a designated position until mission completion."],
  ["S075","Territorial","Deny enemy access","Prevent enemy occupation of a designated area."],
  ["S076","Territorial","Secure multiple objectives","Control a specified number of additional locations."],
  ["S077","Territorial","Locate hidden emplacements","Discover concealed enemy defenses."],
  ["S078","Territorial","Identify minefields","Discover designated enemy minefield locations."],
  ["S079","Territorial","Establish defensive perimeter","Secure designated positions around a friendly asset."],
  ["S080","Territorial","Reconnoiter enemy approach","Investigate designated enemy approach routes."],
  ["S081","Performance","Complete mission rapidly","Complete the primary objective within a specified number of turns."],
  ["S082","Performance","No friendly units destroyed","Complete the mission without losing a deployed unit."],
  ["S083","Performance","No friendly personnel lost","Complete the mission without personnel fatalities."],
  ["S084","Performance","No BattleMechs destroyed","Complete the mission without losing a BattleMech."],
  ["S085","Performance","No combat vehicles destroyed","Complete the mission without losing a combat vehicle."],
  ["S086","Performance","Limited friendly losses","Remain below a specified friendly loss threshold."],
  ["S087","Performance","Complete full extraction","Successfully withdraw all designated friendly units."],
  ["S088","Performance","Preserve support assets","Prevent destruction of friendly BSP support units."],
  ["S089","Performance","Capture rather than destroy","Obtain designated enemy assets intact."],
  ["S090","Performance","Complete before reinforcements","Complete the objective before enemy reinforcements arrive."],
  ["S091","Performance","Avoid civilian casualties","Prevent civilian fatalities."],
  ["S092","Performance","Extract all recoverable assets","Evacuate every designated recoverable objective."],
  ["S093","Performance","Prevent friendly capture","Prevent friendly personnel from becoming prisoners."],
  ["S094","Performance","Recover friendly casualties","Evacuate designated wounded personnel."],
  ["S095","Performance","Maintain operational readiness","Complete the mission with a specified portion of the force operational."]
 ];
 const fields=[
  ["Objective quantity","1–10",null],
  ["Potential objective locations","1–10",null],
  ["Actual objective locations","1–5",null],
  ["Objective visibility","Known, suspected, concealed",["Known","Suspected","Concealed"]],
  ["Objective mobility","Stationary, moving, attempting evacuation",["Stationary","Moving","Attempting evacuation"]],
  ["Target affiliation","Friendly, hostile, neutral",["Friendly","Hostile","Neutral"]],
  ["Target type","Building, personnel, vehicle, BattleMech, cargo, intelligence, emplacement",["Building","Bridge","Personnel","Vehicle","BattleMech","Cargo","Intelligence","Emplacement"]],
  ["Building size","Small, medium, large",["Small","Medium","Large"]],
  ["Building type","Civilian, industrial, military, hardened military",["Civilian","Industrial","Military","Hardened military"]],
  ["Building condition","Intact, damaged, abandoned",["Intact","Damaged","Abandoned"]],
  ["Recovery method","None, personnel transport, cargo transport, infantry, BA, BattleMech hands",["None","Personnel transport","Cargo transport","Infantry","BA","BattleMech hands"]],
  ["Equipment supplied","None, APC, transport, engineering vehicle, other",["None","APC","Transport","Engineering vehicle","Other"]],
  ["Detection range","Standard units: 2 hexes; BAP: 4 hexes",["Standard units: 2 hexes; BAP: 4 hexes"]],
  ["Extraction required","Yes, no",["Yes","No"]],
  ["Extraction location","Friendly edge, designated edge, landing zone, specific location",["Friendly edge","Designated edge","Landing zone","Specific location"]],
  ["Time limit","None or specified turns",null],
  ["Reinforcement arrival","None or specified turn",null],
  ["Minimum completion","All, specific quantity, percentage",null],
  ["Collateral restrictions","None, designated structures, civilians, all infrastructure",["None","Designated structures","Civilians","All infrastructure"]],
  ["Enemy objective knowledge","None, partial, complete",["None","Partial","Complete"]],
  ["Friendly objective knowledge","None, partial, complete",["None","Partial","Complete"]],
  ["Enemy competing objective","Yes, no",["Yes","No"]],
  ["Reward type","SP, reputation, salvage, equipment, intelligence",["SP","Reputation","Salvage","Equipment","Intelligence"]],
  ["Objective disclosure","Public, hidden until discovered, hidden until triggered",["Public","Hidden until discovered","Hidden until triggered"]],
  ["Marker type","None, intelligence, recoverable asset, target location",["None","Intelligence","Recoverable asset","Target location"]]
 ];
 const modifiers=[["Incomplete intelligence","Multiple suspected objective locations."],["False intelligence","Some suspected locations are empty or decoys."],["Enemy reinforcements","Additional hostile units arrive during the battle."],["Friendly reinforcements","Additional friendly units arrive during the battle."],["Competing mercenaries","A third party seeks the same objective."],["Enemy evacuation","The enemy is attempting to remove the objective."],["Prepared defenses","Enemy BSP turrets, bunkers or minefields are present."],["Off-map support","One or both forces have purchased artillery or air support."],["Limited deployment","Friendly deployment zones are restricted."],["Multiple approaches","Friendly units may deploy from multiple areas."],["Scattered deployment","Enemy units begin dispersed across the battlefield."],["Civilian presence","Civilian personnel or structures must be considered."],["Contested salvage","Salvage must be physically secured before withdrawal."],["Abandoned installation","Objective facilities are initially unoccupied."],["Damaged infrastructure","Buildings or equipment begin damaged."],["Hazardous cargo","Objective equipment must be protected from damage."],["Mission-provided equipment","Employer supplies necessary support equipment."],["Limited extraction","Only designated extraction points are available."],["Enemy alert","Defenders are prepared for the attack."],["Surprise attack","Defenders are initially dispersed or unprepared."],["Unknown enemy strength","Exact enemy composition is initially concealed."],["Adverse weather","Applicable existing environmental rules are used."],["Night operation","Applicable existing night combat rules are used."],["Restricted collateral damage","Certain assets must not be destroyed."],["Multiple enemy factions","More than one opposing force is present."]];
 const maps=new Map(definitions.map(([id,category,title,condition])=>[id,{id,category,title,condition}]));
 const primary=definitions.filter(([id])=>id.startsWith('P')).map(([id])=>maps.get(id));
 const secondary=definitions.filter(([id])=>id.startsWith('S')).map(([id])=>maps.get(id));
 const compatibility={
  Assault:['Combat','Destruction','Intelligence and recovery','Performance'],
  Capture:['Combat','Preservation','Intelligence and recovery','Territorial'],
  Recovery:['Intelligence and recovery','Preservation','Territorial','Performance'],
  Defense:['Combat','Preservation','Territorial','Performance'],
  Escort:['Preservation','Combat','Intelligence and recovery','Performance'],
  Reconnaissance:['Intelligence and recovery','Territorial','Preservation','Performance'],
  Interdiction:['Combat','Destruction','Intelligence and recovery','Performance']
 };
 const categories=Object.keys(compatibility);
 const statuses=['Pending','Achieved','Failed'];
 const goals=[
  [/bridge|crossing/i],[/power|generator/i],[/communi|radar/i],[/landing zone|spaceport/i],
  [/civilian|settlement/i],[/industrial|factory/i],[/supply|fuel|ammunition|depot/i],
  [/prototype/i],[/fortifi|turret|emplacement|bunker/i],[/artillery/i],[/military installation/i]
 ].map(([match])=>match);
 function categoryFor(contract,briefing){
  const combined=(contract.action||'')+' '+briefing;
  if(/escort|deliver|convoy duty|transport duty/i.test(combined))return 'Escort';
  if(/recover|extract|rescue|salvage/i.test(combined))return 'Recovery';
  if(/defen|garrison|protect|hold|security/i.test(combined))return 'Defense';
  if(/recon|survey|scout|observation/i.test(combined))return 'Reconnaissance';
  if(/interdict|ambush|intercept|sabotage|deny/i.test(combined))return 'Interdiction';
  if(/capture|secure|occupation/i.test(combined))return 'Capture';
  return 'Assault';
 }
 function candidates(goal){
  const source=goal.title+' '+goal.condition;
  const destructive=/\b(destroy|eliminate|demolish|disable|neutralize)\b/i.test(source);
  const protective=/\b(preserve|protect|intact|prevent destruction|defend)\b/i.test(source);
  return secondary.filter(row=>{
   if(!compatibility[goal.category].includes(row.category))return false;
   const target=row.title+' '+row.condition;
   const same=goals.some(match=>match.test(source)&&match.test(target));
   if(!same)return true;
   if(destructive&&/preserve|protect|intact|rather than destroy/i.test(target))return false;
   if(protective&&row.category==='Destruction')return false;
   return true;
  });
 }
 const pick=items=>items[Math.floor(Math.random()*items.length)];
 const limited=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
 function restoreGoal(raw,tier){
  if(!raw||typeof raw!=='object')return null;
  const rule=maps.get(raw.id);
  const air=tier==='S'&&/^air-[1-8]$/.test(raw.id);
  const bonus=tier==='S'&&/^twist-T\d{3}$/.test(raw.id)&&twistMetadata.get(raw.id.slice(6))?.createsSecondaryObjective;
  const militia=tier==='S'&&/^(militia-survival|infrastructure-(protect|attack))$/.test(raw.id);
  if(raw.id!=='briefing'&&!rule?.id.startsWith(tier)&&!bonus&&!air&&!militia)return null;
  if(raw.id==='briefing'&&tier!=='P')return null;
  const title=limited(raw.title,160)||rule?.title;
  const condition=limited(raw.condition,1500)||rule?.condition;
  if(!title||!condition)return null;
  return {id:raw.id,category:rule?.category||(categories.includes(raw.category)?raw.category:'Assault'),title,condition,
   status:statuses.includes(raw.status)?raw.status:'Pending',
   parameters:Object.fromEntries(fields.flatMap(([label])=>{
    const value=limited(raw.parameters?.[label],180);return value?[[label,value]]:[];
   })),notes:limited(raw.notes,1200)};
 }
 function restore(raw){
  const main=restoreGoal(raw?.primary,'P');
  if(!main)return undefined;
  const allowed=new Set(candidates(main).map(row=>row.id));
  const saved=Array.isArray(raw.secondaries)?raw.secondaries:[raw.secondary];
  const secondaries=[];
  for(const item of saved.slice(0,5)){
   const goal=restoreGoal(item,'S');
   if(goal&&(allowed.delete(goal.id)||(/^(?:twist-|air-)/.test(goal.id)||/^(militia-survival|infrastructure-)/.test(goal.id))&&!secondaries.some(saved=>saved.id===goal.id)))secondaries.push(goal);
  }
  return {primary:main,secondaries,modifier:modifiers.some(([name])=>name===raw.modifier)?raw.modifier:''};
 }
 function withInfrastructure(objectives,sites){
  if(!objectives||!sites.length||objectives.secondaries.some(goal=>goal.id.startsWith('infrastructure-')))return objectives;
  const site=sites[0],friendly=site.side==='Friendly';
  const goal={id:friendly?'infrastructure-protect':'infrastructure-attack',category:objectives.primary.category,
   title:friendly?'Protect the installation':'Disrupt the installation',
   condition:friendly?'Keep the GM-designated support facility or organic garrison operational through the engagement.':
    'Capture or disable a GM-designated logistical facility at the enemy installation.'};
  return restore({...objectives,secondaries:[...objectives.secondaries.slice(0,4),goal]});
 }
 function generate(contract){
  const briefing=String(contract.brief||'').match(/^Primary objective:\s*(.+)$/im)?.[1]||'';
  const operation=ContractBoard.airOperation(contract.action);
  const category=operation?.category||categoryFor(contract,briefing);
  const goal=briefing||operation?{id:'briefing',category,title:operation?.name||'Contract briefing objective',condition:briefing||operation.primary}:
   pick(primary.filter(row=>row.category===category));
  const militia=ContractBoard.militiaPlan(contract);
  if(militia)return restore({primary:goal,secondaries:[{id:'militia-survival',category,title:'All trainees survive',condition:'Bring all '+militia.units.length+' trainee pilots back alive.'}]});
  const count=pick([1,2,2,3,3,3,3,4,4,5]);
  const pool=candidates(goal);
  const secondaries=operation?[{id:operation.id,category:operation.secondaryCategory,title:operation.secondary,condition:operation.secondary}]:[];
  while(secondaries.length<count&&pool.length){
   const index=Math.floor(Math.random()*pool.length);
   secondaries.push(pool.splice(index,1)[0]);
  }
  return restore({primary:goal,secondaries});
 }
 const twistTable=[
  ["T001","Outdated intelligence","The primary objective has been relocated to another building."],
  ["T002","Underestimated defenses","Additional turrets or bunkers are present."],
  ["T003","Unexpected garrison","Additional enemy units are present."],
  ["T004","Overestimated opposition","The defending force is considerably weaker than expected."],
  ["T005","False objective","The reported objective is a decoy."],
  ["T006","Hidden reserves","An additional enemy formation is concealed from initial intelligence."],
  ["T007","Misidentified equipment","Enemy units are different variants than reported."],
  ["T008","Unexpected technology","The enemy possesses unexpectedly advanced equipment."],
  ["T009","Incorrect terrain intelligence","A reported road, bridge or crossing is unusable."],
  ["T010","Compromised intelligence","The enemy knows the mercenaries' intended approach."],
  ["T011","Moving objective","The target is being transported to another location."],
  ["T012","Objective evacuation","Enemy forces are preparing to evacuate the objective."],
  ["T013","Multiple genuine objectives","More than one potential objective location contains valuable assets."],
  ["T014","Oversized prototype","The objective requires heavier recovery equipment than expected."],
  ["T015","Damaged objective","The objective cannot move under its own power."],
  ["T016","Additional passengers","The HVT has additional personnel requiring evacuation."],
  ["T017","Fragmented intelligence","Multiple locations contain different portions of the required information."],
  ["T018","Unexpected recovery opportunity","An additional valuable asset is discovered near the primary objective."],
  ["T019","Imminent demolition","The enemy intends to destroy the objective rather than surrender it."],
  ["T020","Objective already secured","A third party has possession of the objective."],
  ["T021","Uncooperative HVT","The target refuses evacuation without additional personnel or equipment."],
  ["T022","Misidentified target","The supposed prototype or HVT is not what the employer described."],
  ["T023","Hidden storage","The objective is located in a concealed portion of the facility."],
  ["T024","Abandoned objective","The defenders have abandoned the objective to protect another location."],
  ["T025","Unexpected cargo","The recovered asset contains additional valuable material."],
  ["T026","Enemy counterattack","Defenders abandon their positions and launch an offensive."],
  ["T027","Fighting withdrawal","Enemy units begin withdrawing while protecting an asset."],
  ["T028","Unexpected surrender","A designated enemy unit offers to surrender."],
  ["T029","Enemy desertion","Part of the opposing force abandons the battlefield."],
  ["T030","Enemy infighting","Elements of the opposing force turn against each other."],
  ["T031","Inexperienced commander","The enemy formation is poorly coordinated."],
  ["T032","Veteran commander","The enemy force demonstrates unusually effective coordination."],
  ["T033","Enemy salvage attempt","Enemy recovery assets arrive to retrieve damaged equipment."],
  ["T034","Enemy rescue operation","The enemy prioritizes recovering a downed pilot or commander."],
  ["T035","Defensive redeployment","Enemy units relocate to protect a newly threatened objective."],
  ["T036","Enemy morale collapse","Enemy morale deteriorates earlier than expected."],
  ["T037","Rearguard action","Part of the enemy force remains behind to cover a withdrawal."],
  ["T038","Enemy offensive elsewhere","Some defenders are recalled to another battlefield."],
  ["T039","Unexpected enemy support","Enemy artillery, air or vehicle support becomes available."],
  ["T040","Enemy logistical failure","Designated enemy units begin with existing damage or reduced ammunition."],
  ["T041","Rival mercenary company","Another mercenary force is pursuing the same objective."],
  ["T042","Opportunistic raiders","An unrelated raiding force enters the area."],
  ["T043","Local militia","Local defenders intervene to protect their community."],
  ["T044","Corporate security","A corporation deploys forces to protect its property."],
  ["T045","Unexpected Clan presence","A Clan formation has interests in the area."],
  ["T046","Local resistance","Local personnel offer information or assistance."],
  ["T047","Friendly reconnaissance team","Friendly scouts provide additional intelligence."],
  ["T048","Neutral salvage team","A recovery team is attempting to collect battlefield salvage."],
  ["T049","Disputed ownership","Another faction claims ownership of the objective."],
  ["T050","Unanticipated ceasefire","One faction requests a temporary cessation of hostilities."],
  ["T051","Friendly mercenary arrival","Another contracted company arrives to assist."],
  ["T052","Unaffiliated civilian convoy","A civilian convoy unexpectedly enters the battlefield."],
  ["T053","Refugee evacuation","Civilians attempt to leave the combat area."],
  ["T054","Independent bounty hunter","A third party is pursuing a specific enemy pilot or commander."],
  ["T055","Unexpected witnesses","Neutral observers document the mercenaries' conduct."],
  ["T056","Expanded contract","The employer offers additional payment for a new objective."],
  ["T057","Revised priorities","The employer changes which asset is most important."],
  ["T058","Emergency evacuation","The employer requests immediate extraction of additional personnel."],
  ["T059","Preserve the facility","A previously expendable structure must now be preserved for a bonus."],
  ["T060","Undisclosed employer interests","The employer has another reason for targeting the installation."],
  ["T061","Employer misinformation","The employer knowingly provided incomplete intelligence."],
  ["T062","Equipment failure","Employer-provided equipment arrives damaged or unreliable."],
  ["T063","Additional support authorized","The employer provides unexpected battlefield support."],
  ["T064","Salvage bonus authorized","The employer offers additional salvage rights for a specific objective."],
  ["T065","Capture preference","The employer offers a bonus for capturing rather than destroying an asset."],
  ["T066","Contract cancellation","The employer requests withdrawal with payment based on progress."],
  ["T067","Emergency deadline","Another event creates a new urgency to complete the contract."],
  ["T068","Employer under attack","The employer's nearby assets require assistance."],
  ["T069","Communications interruption","The employer becomes temporarily unavailable."],
  ["T070","Unexpected employer generosity","An additional payment is offered for completing an existing objective."],
  ["T071","Damaged bridge","A designated crossing is unusable."],
  ["T072","Industrial accident","A portion of the industrial complex becomes hazardous."],
  ["T073","Structural collapse","An existing damaged building collapses."],
  ["T074","Deteriorating weather","Applicable existing weather rules become relevant."],
  ["T075","Reduced visibility","Smoke, dust or fog affects the battlefield."],
  ["T076","Power failure","Powered infrastructure and applicable facility equipment cease operating."],
  ["T077","Abandoned defenses","Previously active enemy emplacements are found abandoned."],
  ["T078","Discovered defensive works","Additional prepared defensive positions are discovered."],
  ["T079","Undisclosed minefields","Pre-existing minefields are encountered."],
  ["T080","Unexpected route","A previously unknown crossing or access route is discovered."],
  ["T081","Compromised extraction zone","The designated extraction zone becomes unavailable."],
  ["T082","Alternative extraction zone","A more favorable extraction location becomes available."],
  ["T083","Industrial fire","A fire begins in a designated facility."],
  ["T084","Damaged mission equipment","An unattended mission asset is discovered damaged."],
  ["T085","Environmental hazard discovered","A previously unreported terrain hazard is identified."],
  ["T086","Valuable abandoned BattleMech","A repairable BattleMech is discovered."],
  ["T087","Abandoned combat vehicle","A recoverable vehicle is discovered."],
  ["T088","Unexpected Lostech","A previously unknown technological asset is discovered."],
  ["T089","Valuable intelligence cache","Intelligence reveals potential future contracts."],
  ["T090","Spare parts warehouse","Additional repair components are available for recovery."],
  ["T091","Advanced weapons cache","Valuable weapons become available as salvage."],
  ["T092","Enemy defector","An enemy pilot or technician offers to defect."],
  ["T093","Potential recruit","A skilled pilot or technician becomes available for hire."],
  ["T094","Enemy equipment surrender","Enemy personnel offer to surrender valuable equipment intact."],
  ["T095","Additional employer bonus","The employer offers payment for an optional recovery opportunity."],
  ["T096","Friendly reinforcements","Friendly units arrive earlier than expected."],
  ["T097","Additional transport","A usable transport becomes available."],
  ["T098","Valuable supply cache","Supplies can be recovered for additional SP."],
  ["T099","Strategic discovery","Intelligence identifies another valuable installation."],
  ["T100","Employer recommendation","Mission success creates a new employer relationship or contract opportunity."],
  ["T101","Frozen escrow","The MRBC escrow account is frozen. The employer cannot pay."],
  ["T102","Government collapse","The government employing the company ceases to function."],
  ["T103","Employer bankruptcy","The employer runs out of money but still desperately needs assistance."],
  ["T104","A promise kept","The employer is killed, leaving the mercenaries with an unfulfilled promise."],
  ["T105","Mercy mission","Civilians request protection but have nothing to offer in payment."],
  ["T106","Last transport out","Friendly personnel and civilians need protection during the final evacuation."],
  ["T107","Blood money","The employer offers an enormous bonus for an ethically questionable objective."],
  ["T108","Better offer","The opposition offers more than the original contract to switch sides."],
  ["T109","Paid to walk away","The opposition offers payment to withdraw without completing the contract."],
  ["T110","Employer betrayal","The employer turns against the mercenaries after their objective is completed."],
  ["T111","Disposable assets","The employer knowingly sent the mercenaries on an expendable mission."],
  ["T112","Political scapegoat","The company discovers it is being blamed for actions committed by its employer."],
  ["T113","False flag","The apparent identity of the opposing force was deliberately misrepresented."],
  ["T114","Innocent target","A supposed military target turns out to be a civilian installation."],
  ["T115","Desperate defenders","The enemy is defending its own community rather than pursuing military conquest."],
  ["T116","Friendly fire orders","The employer demands the destruction of former allied forces."],
  ["T117","Abandoned allies","The employer orders withdrawal while allied personnel remain trapped."],
  ["T142","Interdicted supply route","Local supply deliveries have been interrupted. The GM can set a temporary loss of sustainment or set up a resupply objective."],
  ["T143","Emergency reinforcement","The employer offers replacement vehicles, spare parts or a prefabricated support station."],
  ["T144","Infrastructure sabotage","Suspected sabotage has damaged the installation’s support network."],
  ["T145","Forgotten maintenance vault","An inspection discovers an old workshop and stockpile beneath the installation."],
  ["T141","Opposition buyout","The opposition offers twice the signed monthly pay to abandon the employer. Accepting costs 2 reputation and terminates the contract."],
  ["T118","Honor versus profit","Honoring an existing commitment means forfeiting a lucrative opportunity."],
  ["T119","Conflicting contracts","Two legitimate employers have issued incompatible contracts."],
  ["T120","Change of government","A new government refuses to recognize the original contract."],
  ["T121","Political assassination","The alleged military commander is actually a political reformer."],
  ["T122","Prisoner dilemma","The employer demands prisoners whom the mercenaries have reason to protect."],
  ["T123","Unexpected atrocity","The company discovers evidence of misconduct by its employer."],
  ["T124","Enemy humanitarian request","An opposing commander requests assistance evacuating civilians."],
  ["T125","Honorable adversary","An enemy commander offers a mutually beneficial negotiated settlement."],
  ["T126","Former comrades","The opposing force includes pilots previously allied with the company."],
  ["T127","Personal connection","The objective involves someone connected to a company member."],
  ["T128","Debt of honor","A former ally requests assistance without being able to pay."],
  ["T129","Unpaid garrison","Enemy defenders have not been paid and are willing to negotiate."],
  ["T130","Payment in kind","The employer offers equipment, property or supplies instead of SP."],
  ["T131","Local benefactor","A third party offers to finance an otherwise unpaid humanitarian mission."],
  ["T132","Community gratitude","Local residents offer supplies, repairs or recruits after receiving assistance."],
  ["T133","Unexpected inheritance","A deceased employer transfers assets to the company in recognition of its service."],
  ["T134","Contractual loophole","The company discovers it is legally entitled to withdraw without penalty."],
  ["T135","Employer ransom","The individual authorizing payment has been captured."],
  ["T136","Corporate power struggle","Rival executives issue competing instructions."],
  ["T137","Mutiny","The employer's own military forces rebel against its leadership."],
  ["T138","Peace agreement","A ceasefire is announced while the company is still engaged in its contract."],
  ["T139","Dangerous evidence","Recovered intelligence implicates the employer in serious wrongdoing."],
  ["T140","Keeping your word","Completing the original objective is no longer financially advantageous, but remains possible."]
 ];
 const triggers=[
  ["Deployment","During initial battlefield setup."],
  ["First contact","When enemy forces are first encountered."],
  ["First objective investigated","When the first eye marker is resolved."],
  ["Objective discovered","When the genuine objective is identified."],
  ["Objective recovered","When the objective is collected."],
  ["Extraction begins","When the recovery unit begins withdrawing."],
  ["Designated turn","At a predetermined turn."],
  ["Enemy losses","When a predetermined enemy loss threshold is reached."],
  ["Friendly losses","When a predetermined friendly loss threshold is reached."],
  ["Enemy commander lost","When the enemy commander is eliminated or captured."],
  ["Designated building approached","When friendly units approach a particular structure."],
  ["Designated building destroyed","When a particular structure is destroyed."],
  ["Reinforcements arrive","When a reinforcement event occurs."],
  ["Mission completion","During post-battle recovery or debriefing."],
  ["Designated location investigated","When the GM-designated objective marker is investigated."]
 ];
 const twistTypes=['No twist','Minor complication','Major complication','Unexpected opportunity','Mixed opportunity and complication','Narrative or moral dilemma'];
 const majorTwists=new Set([2,3,5,6,8,9,10,12,14,16,19,20,21,22,26,30,32,39,41,42,44,45,49,56,57,58,61,66,67,68,71,73,76,79,81,83,85]);
 const opportunities=new Set([4,18,24,25,28,29,36,38,46,47,50,51,63,64,65,70,77,80,82]);
 const intelligenceQuality={Excellent:.05,Good:.10,Average:.20,Poor:.35,Unreliable:.50,Unknown:.30};
 const rankOf=id=>Number(id.slice(1));
 const twistRank=id=>{const rank=rankOf(id);if(rank>=142)return rank===142||rank===144?2:3;return rank>=101?5:rank>=86||opportunities.has(rank)?3:majorTwists.has(rank)?2:1;};
 const ruleGroups=[
  {ids:[1,5,13,17,23],requiredTags:['search'],possibleTriggers:['First objective investigated','Objective discovered']},
  {ids:[16,21],requiredTags:['personnel','extraction'],possibleTriggers:['Objective discovered','Extraction begins']},
  {ids:[14],requiredTags:['recovery'],possibleTriggers:['Objective discovered']},
  {ids:[15,25],requiredTags:['recovery'],possibleTriggers:['Objective discovered','Objective recovered']},
  {ids:[9,71,80],requiredTags:['crossing'],possibleTriggers:['Deployment','First contact']},
  {ids:[19,59,72,73,76,77,78,83],requiredTags:['structure'],possibleTriggers:['Deployment','First contact','Designated building approached']},
  {ids:[81,82],requiredTags:['extraction'],possibleTriggers:['Objective recovered','Extraction begins']},
  {ids:[74,75],excludedTags:['indoor'],possibleTriggers:['Deployment','Designated turn']},
  {ids:[11,12,97],excludedTags:['hold-position'],possibleTriggers:['First contact','Objective discovered','Designated turn']},
  {ids:[2,39,63,77,78,79],requiresAdditionalBSP:true},
  {ids:[3,6,35,38,41,42,43,44,45,51,96],requiresAdditionalOPFOR:true},
  {ids:[47,51,52,53,96],requiresAdditionalOPFOR:false},
  {ids:[1,5,11,13,17,22,57,66,67,81,82],changesPrimaryObjective:true},
  {ids:[16,18,25,56,58,59,64,65,68,70,89,90,95,98],createsSecondaryObjective:true},
  {ids:[89,99],followUpContract:{name:'Prototype recovery lead',action:'Recovery',objective:'Locate and recover the technology identified in the intelligence cache.'}},
  {ids:[100],followUpContract:{name:'Employer referral',action:'Reconnaissance',objective:'Scout the installation identified by the new employer and report its defenses.'}}
 ];
 const narrativeChoices={
  finance:[
   ['Complete the contract','Accept the financial loss and consider goodwill, reputation, or future employment.'],
   ['Negotiate payment in kind','Agree on salvage, equipment, or supplies through the existing settlement.'],
   ['Withdraw or obtain a formal release','Keep resources in reserve and record any contractual consequences.']],
  humanitarian:[
   ['Protect or evacuate the people at risk','Consider allied support, future access to local facilities, or new recruits.'],
   ['Negotiate help or an alternative route','Agree on safe passage, employer assistance, or third-party support.'],
   ['Continue the original mission','Record the decision and any effects on local goodwill.']],
  offers:[
   ['Honor the original contract','Consider goodwill with the original employer and forgo the competing payment.'],
   ['Accept the alternative offer','Record agreed payment and any damage to employer relations.'],
   ['Negotiate a compromise','Agree on a limited objective, ceasefire, or release before changing terms.']],
  misconduct:[
   ['Refuse the revised order','Record lost payment or employer standing and any resulting alliances.'],
   ['Expose or preserve the evidence','Consider future contracts, political allies, and employer retaliation.'],
   ['Negotiate a different objective','Give players a viable alternative and record any revised pay or terms.']],
  relations:[
   ['Honor the agreement or relationship','Consider reputation, alliance, recruit, or future contract consequences.'],
   ['Negotiate a new agreement','Record the revised terms, payment, or support.'],
   ['Decline and keep the original assignment','Record the choice and any effect it has on future relations.']]
 };
 function dilemmaChoices(number){
  if(number===141)return [['Accept the buyout','Terminate the contract, collect twice monthly pay and lose 2 reputation at settlement.'],['Stay loyal','Continue under the original terms.']];
  if(number===102)return [
   ['Withdraw after securing a formal release','Preserve company resources. The original payment may remain frozen.'],
   ['Complete the original evacuation','Consider reputation and goodwill even if payment is unavailable.'],
   ['Negotiate alternative compensation','Settle in equipment, supplies, or other assets instead of SP.'],
   ['Expand the evacuation','Protect additional civilians at greater risk and expense.']
  ];
  if([101,103,120,130,133,134,135].includes(number))return narrativeChoices.finance;
  if([105,106,114,115,117,122,124,128,131,132].includes(number))return narrativeChoices.humanitarian;
  if([107,108,109,118,119,125,129,138,140].includes(number))return narrativeChoices.offers;
  if([110,111,112,113,116,121,123,136,137,139].includes(number))return narrativeChoices.misconduct;
  return narrativeChoices.relations;
 }
 const twistMetadata=new Map(twistTable.map(([id,title,playerRevealText])=>{
  const number=rankOf(id),rank=twistRank(id);
  const meta={id,title,weight:number===67||number===66?1:2,polarity:rank===5?'neutral':rank===3?'opportunity':'complication',
   severity:rank===2||rank===5?'major':rank===3?'moderate':'minor',requiredTags:[],excludedTags:[],
   possibleTriggers:['Deployment','First contact','Designated turn'],
   requiresAdditionalOPFOR:false,requiresAdditionalBSP:false,changesPrimaryObjective:false,createsSecondaryObjective:false,
   followUpContract:null,playerRevealText,gmInstructions:''};
  if(number>=142){
   meta.requiredTags=['infrastructure'];
   meta.gmInstructions=number===143?'Add an asset using Employer reinforcement if the employer authorizes it.':
    'Decide the exact effect and duration before play. Record any change to baseline ISC as an explicit scenario event.';
  }
  if(number===141){meta.requiredTags=['generated-chain'];meta.polarity='mixed';}
  for(const {ids,...rules} of ruleGroups)if(ids.includes(number))Object.assign(meta,rules);
  if(number===89||number===99)meta.possibleTriggers=['Designated location investigated','Objective recovered','Mission completion'];
  if(number===100)meta.possibleTriggers=['Mission completion'];
  if(rank===5){
   meta.choices=dilemmaChoices(number);
   meta.possibleTriggers=[104,110,112,132,133].includes(number)?['Mission completion']:
    [102,114,121,122,127,135,139].includes(number)?['Objective discovered','Designated turn']:['First contact','Designated turn'];
   if([102,103,104,110,114,116,117,119,120,121,135,136,137,138].includes(number))meta.changesPrimaryObjective=true;
   if([105,106,117,124,128,131].includes(number))meta.createsSecondaryObjective=true;
  }
  if([28,34,37,50].includes(number))meta.possibleTriggers=['First contact','Enemy losses','Enemy commander lost'];
  if([39,63,96].includes(number))meta.possibleTriggers=['Designated turn','Reinforcements arrive'];
  meta.gmInstructions=[
   meta.requiresAdditionalOPFOR?'Prepare the additional hostile units before deployment. Give them an entry point and arrival condition.':'',
   meta.requiresAdditionalBSP?'Choose and budget the affected support assets before deployment.':'',
   meta.changesPrimaryObjective?'Decide how the original objective can still be achieved, or agree on an equivalent alternative before play.':'',
   meta.createsSecondaryObjective?'If used, give this optional objective a completion condition and agree on its reward before revealing it.':'',
   meta.followUpContract?'Keep this lead if the players recover the information or earn the referral.':'',
   rank===5?'Prepare viable choices and discuss any lasting consequences at settlement. Use the existing SP, reputation, salvage, and contract rules.':''
  ].filter(Boolean).join(' ')||'Decide the affected unit, location, or equipment before deployment.';
  return [id,meta];
 }));
 function missionTags(entry){
  const goals=[entry?.objectives?.primary,...(entry?.objectives?.secondaries||[])].filter(Boolean);
  const text=[entry?.contract?.name,entry?.contract?.action,entry?.contract?.brief,...goals.flatMap(goal=>
   [goal.title,goal.condition,...Object.values(goal.parameters||{})])].join(' ');
  const checks={
   search:/search|investigat|conceal|suspect|recov|locate|intel/i,
   personnel:/personnel|scientist|pilot|hvt|hostage|crew/i,
   extraction:/extract|evacuat|recover|withdraw/i,
   recovery:/recov|salvage|prototype|extract/i,
   crossing:/bridge|crossing|river/i,
   structure:/building|installation|facility|industrial|depot|plant|emplacement|fortifi/i,
   indoor:/indoors only|entirely indoors/i,
   'hold-position':/hold (?:the |a )?position|hold ground|remain stationary/i
  };
  return new Set(Object.keys(checks).filter(tag=>checks[tag].test(text)));
 }
 function weightedPick(items){
  if(!items.length)return;
  let threshold=Math.random()*items.reduce((sum,item)=>sum+item.weight,0);
  return items.find(item=>(threshold-=item.weight)<0)||items.at(-1);
 }
 function makeEvent(meta){
  const trigger=pick(meta.possibleTriggers);
  const description=triggers.find(([name])=>name===trigger)[1];
  const conditions={
   'Designated turn':()=> 'At the start of Turn '+pick([3,4,5])+'.',
   'Enemy losses':()=> 'After the enemy loses at least 25% of its starting units.',
   'Friendly losses':()=> 'After the friendly force loses at least 25% of its starting units.',
   'Designated building approached':()=> 'When a friendly unit comes within two hexes of the GM-designated building.'
  };
  return {id:meta.id,trigger,condition:conditions[trigger]?.()||description};
 }
 const quality=value=>Object.hasOwn(intelligenceQuality,value)?value:'Unknown';
 function rollTwist(entry,level){
  const intel=quality(level);
  const tags=missionTags(entry);
  if(entry.contract?.chainId)tags.add('generated-chain');
  if(entry.objectives?.secondaries.some(goal=>goal.id.startsWith('infrastructure-')))tags.add('infrastructure');
  const eligible=[...twistMetadata.values()].filter(meta=>meta.requiredTags.every(tag=>tags.has(tag))&&
   !meta.excludedTags.some(tag=>tags.has(tag)));
  const roll=Math.random();
  const type=roll<.40?0:roll<.65?1:roll<.75?2:roll<.90?3:5;
  // Intelligence events occupy the non-routine 60% so the listed odds are per mission.
  const intelligence=weightedPick(type&&Math.random()<intelligenceQuality[intel]/.60?
   eligible.filter(meta=>rankOf(meta.id)<=10):[]);
  const choose=rank=>weightedPick(eligible.filter(meta=>rankOf(meta.id)>10&&twistRank(meta.id)===rank));
  const buyout=type===5&&tags.has('generated-chain')&&Math.random()<.25;
  const selected=type?[buyout?twistMetadata.get('T141'):choose(type)]:[];
  if(intelligence){
   const complication=selected.findIndex(meta=>meta?.polarity==='complication');
   if(complication>=0)selected[complication]=intelligence;
   else selected.push(intelligence);
  }
  const results=selected.filter(Boolean);
  const mixed=results.some(meta=>meta.polarity==='opportunity')&&results.some(meta=>meta.polarity==='complication');
  const resultType=type===5?5:mixed?4:results.length?twistRank(results[0].id):0;
  return {type:resultType,quality:intel,events:results.map(makeEvent),revealed:[],decisions:{}};
 }
 function restoreTwist(raw){
  if(!Number.isInteger(raw?.type)||!twistTypes[raw.type])return undefined;
  const saved=Array.isArray(raw.events)?raw.events:(Array.isArray(raw.ids)?raw.ids.map(id=>({id,trigger:raw.trigger,condition:raw.condition})):[]);
  const events=[];
  for(const item of saved.slice(0,2)){
   const trigger=triggers.find(([name])=>name===item?.trigger);
   if(!twistMetadata.has(item?.id)||!trigger||events.some(other=>other.id===item.id))continue;
   events.push({id:item.id,trigger:item.trigger,condition:limited(item.condition,400)||trigger[1]});
  }
  if(raw.type===4?events.length!==2:raw.type?events.length<1:events.length!==0)return undefined;
  const revealed=events.map(event=>event.id).filter(id=>Array.isArray(raw.revealed)&&raw.revealed.includes(id));
  const decisions=Object.fromEntries(revealed.flatMap(id=>{
   const item=raw.decisions?.[id];
   const choice=limited(item?.choice,160);
   if(!twistMetadata.get(id)?.choices?.some(([label])=>label===choice))return [];
   return [[id,{choice,notes:limited(item.notes,1200)}]];
  }));
  return {type:raw.type,quality:quality(raw.quality),events,revealed,decisions};
 }
 function twistDetails(saved){
  return {title:saved.type?twistTypes[saved.type]:'Perfectly accurate intelligence, no twist at all.',
   events:saved.events.map(event=>({...twistMetadata.get(event.id),...event,revealed:saved.revealed.includes(event.id),decision:saved.decisions?.[event.id]}))};
 }
 const byId=id=>maps.get(id);
 return {fields,modifiers,primary,statuses,candidates,restore,generate,withInfrastructure,byId,rollTwist,restoreTwist,twistDetails,intelligenceQuality,quality};
})();
