function companyFinances(model){
 const number=value=>Number.isFinite(Number(value))?Number(value):0;
 const start=number(model.contract?.starting);
 const ledger=model.ledger||[];
 const currentSP=ledger.reduce((total,row)=>total+number(row.cover)+number(row.paid)-number(row.cost),start);
 const reputation=ledger.reduce((total,row)=>total+number(row.rep),number(model.contract?.reputation));
 const scale=Math.max(1,Math.floor(number(model.force?.scale)||number(model.history?.findLast(entry=>!entry.resolution)?.contract.scale)||1));
 return {startingSP:start,currentSP,reputation,scale,monthlyUpkeepSP:scale*500};
}

const CompanyXML=(()=>{
 const MAX_BYTES=750000;
 const encode=new TextEncoder();
 const decode=new TextDecoder('utf-8',{fatal:true});
 const exportGuide="MERCENARIES CAMPAIGN XML · VERSION 1\nThese comments document the importable campaign format. An installations array persists site profiles, baseline ISC, asset status and source assignments, approved locations, and transactions. Standard BSP infrastructure expenditures are recorded per support phase as construction, repair, and sustainment. Quiet phases use base BSP for engineering and persistent minefields only. Unspent BSP expires. Each installation has engineering records with type, hexes, facing, elevation, funding, construction status, damage, and remaining minefield groupings. Passive works are excluded from ISC. Engineering edge placements use four-digit hex plus facing (0812:3), with adjustable height. Engineering definitions provide per-hex, per-edge, or per-crossing BSP rates. Existing minefields and bridges retain their catalog statistics.\nExamples are fictional and illustrate\nthe syntax only. Use the actual campaign data below them as the authoritative starting point.\n\nFORMAT\nThe mercenaryCompany root has version=\"1\" and one unnamed value of type object.\nAn object member is <value name=\"field\" type=\"string\">example</value>.\nArray items are unnamed value elements. Supported types: object, array, string, number,\nboolean (true or false), null (empty), string64 (base64-encoded UTF-8 when XML cannot\nrepresent a character). Escape XML text and attributes. Omit optional fields you do not use.\nDo not add a DTD or custom entities. Object names must be unique. Preserve the root version\nand the campaign object's numeric version: 1. Fields from editable forms, including numbers\nshown as SP or BV, are usually strings. IDs are strings. Computed settings and counters\nare generally numbers. Follow the types in the data and examples.\n\nMISSION AUTHORING\nUse contract for editable mission terms and contract.brief for the scenario. Include situation,\ndeployment zones, opposing force, objectives, turn limit, and success/failure criteria there.\nExample: Defend the depot. Keep 3 of 8 objectives standing through turn 8. Each objective\nuses its own printed Threshold and Check. List reinforcement timing and withdrawal conditions\nin the briefing if applicable. The XML has no separate map or objective scripting format.\nTo prepare an unsigned mission, set draft to null and edit contract and employment. The app\nsigns an offer from Contract sheet. To represent a signed mission, also add a history item\nwith its own contract/agreement snapshots, signedAt and startMonth. The last unresolved\nhistory item is active, so keep at most one unresolved entry. Leave history intact when\nwriting a new draft. A brief describes rules for players; the app does not enforce its\nwin conditions on the map. Preserve unrelated rosters, finances and prior history.\nExample contract fragment:\n <value name=\"name\" type=\"string\">Depot defense</value>\n <value name=\"employer\" type=\"string\">Local militia</value>\n <value name=\"location\" type=\"string\">Depot district</value>\n <value name=\"action\" type=\"string\">Defensive action</value>\n <value name=\"months\" type=\"string\">1</value>\n <value name=\"baseSP\" type=\"string\">1200</value>\n\nPAST MISSIONS AND MSRB HISTORY\nTo show a played mission in MSRB History, add it to the TOP-LEVEL history array beside\ncontract and financialLedger. The editable contract and ledger fields alone do not create\nhistory. Each completed mission needs its own unnamed object entry and a resolution.\nUse chronological order, oldest first. Leave history entries in place when editing the\nnext contract. A past mission may omit signedAt or resolution.month if unknown. An active\nentry needs a valid signedAt and omits resolution. Enter actual payouts in financialLedger\nwhen they should change the Warchest; history describes the outcome and does not add SP.\nExample: insert this inside the top-level company object (append the item if history exists):\n <value name=\"history\" type=\"array\">\n   <value type=\"object\">\n     <value name=\"contract\" type=\"object\">\n       <value name=\"name\" type=\"string\">Depot defense</value>\n       <value name=\"employer\" type=\"string\">Local militia</value>\n       <value name=\"location\" type=\"string\">Depot district</value>\n       <value name=\"brief\" type=\"string\">Hold three buildings through turn eight.</value>\n     </value>\n     <value name=\"startMonth\" type=\"number\">8</value>\n     <value name=\"resolution\" type=\"object\">\n       <value name=\"outcome\" type=\"string\">Completed</value>\n       <value name=\"month\" type=\"number\">8</value>\n       <value name=\"paid\" type=\"number\">500</value>\n       <value name=\"notes\" type=\"string\">Four objectives survived.</value>\n     </value>\n   </value>\n </value>\n\nROOT AND COMPANY\nversion = numeric model version (1). month = current campaign month (e.g. 8, starts at 1).\ncampaignStart = optional in-universe date of campaign month 1 (e.g. 3050-01-01).\nforce: name (Foxtrot Company), commander (Captain Lee), scale (2), bv (6000 available\nBattle Value), bsp (64 Battlefield Support Points). Scale drives upkeep and deployment.\ncompanyFinances is an export summary: startingSP = contract.starting (e.g. 1000);\ncurrentSP = startingSP + all cover + all paid minus all cost (e.g. 850);\nreputation = contract.reputation + all rep entries (e.g. 3);\nscale = company scale (e.g. 1); monthlyUpkeepSP = 500 x scale (e.g. 500).\nImport recalculates these values. Change the ledger or starting values to change totals.\n\nCONTRACT AND EMPLOYMENT\ncontract: name (Depot defense), employer (Local militia), location (Depot district),\naction (Garrison), scale (1), base (100 percent), baseSP (1200 monthly pay),\nsupport (40 percent), supportMode (Straight or Battle; None is possible), supportSP\n(200 covered SP), transport (50 percent), transportSP (150 covered SP), salvage\n(20 percent), salvageMode (Exchange or percentage terms), salvageSP (100 SP),\ncommand (Liaison), months (2 paid months), starting (1000 starting Warchest SP),\nreputation (2 starting reputation), brief (scenario text; can be multiline). Chain fields:\nchainName (Open the Skies), chainPart (1), chainTotal (3), chainCarryover (prior battlefield effects), chainId (stable generated chain identifier), chainTempo (none, armor, or normal), chainReward (pilot for a formal challenge). Prototype Field Trial contracts use prototypePlatform (vehicle for a combat vehicle, otherwise BattleMech) and prototypeTransfer (eligible for employer-approved transfer, otherwise blank). A loaned roster unit stores prototypeLoan (the matching contract signedAt). The settlement stores prototypeDisposition (the outcome of the loan). Train Militia and Steiner Assault Cadre terms use militiaUnits (newline-separated unit variants), militiaShare (percent of deployment BV reserved), and militiaMinimum (trainees required to survive, rounded-up half of the generated detachment). Scale 1 brings one trainee, Scale 2 can bring three, and larger scales add one slot per scale up to seven. Older light and medium BattleMechs fill most slots. At Scale 3 or higher, a detachment of at least three can include one heavy command BattleMech. Steiner Assault Cadre uses Gunnery 6 / Piloting 6 and deducts the skill-adjusted total BV of the listed assault variants. Location-based contracts store parentFaction (affiliation of the employer) and opforFaction (opposing faction) separately from employer. Planning includes the estimated route, jump count and transit time. The resolution stores militiaSurvivors (number of surviving trainees). These fields are part of signed and shared terms.\nplanning\n(offer logistics such as route, operational term, upkeep and the original net estimate).\nPercentages are numeric text without a percent sign. SP amounts are numeric text.\nemployment: employer (Local militia), unit (Foxtrot Company), assignment (Garrison),\nforces (Alpha Lance), from/until (YYYY-MM-DD), location (Depot district), transport\n(50 percent), pay (1200 SP/month), support (Straight 40%), salvage (20%), command\n(Liaison), terms (additional prose), employerSignature and unitSignature (signatory names).\nhistory[]: signedAt (record timestamp, e.g. 2026-12-02T18:00:00.000Z), campaignDate\n(in-universe date at signing, e.g. 3050-08-01), startMonth (8),\nofferId (optional generated offer ID), key (derived contract fingerprint, rebuilt on import),\ncontract/agreement (snapshots using the same fields), company (company name),\nreputationUsed (1), exchanges (negotiation credits, e.g. 0), steps/offeredSteps (negotiation\nindexes as in draft), deployedPilots (array of pilot IDs), supportPlan (archived support.plan),\nresolution (omit for active contract), training (array of completed training records).\nhistory[].objectives: signed mission plan with a primary objective, a secondaries array of up to five\noptional objectives, and a modifier name. Each objective has id (P023, S054, or briefing for a\nbrief-derived primary, or air-1 through air-8 for a prepared secondary), category, title, condition, status (Pending, Achieved, Failed),\nparameters (object of named text values, e.g. Target type: Bridge), and notes (reward\nor scenario details). Use an empty secondaries array for a mission without bonus objectives. Older exports\nwith a single secondary still import.\nSecondary rewards are recorded through the normal contract settlement.\nhistory[].intelligenceQuality: Excellent, Good, Average, Poor, Unreliable, or Unknown.\nhistory[].twist: optional GM roll with type (0 none, 1 minor, 2 major, 3 opportunity,\n4 mixed, 5 narrative dilemma), quality (intelligence at roll time), events (up to two objects with id, trigger,\nand condition), and revealed (array of IDs made visible in the player briefing). For a revealed dilemma, decisions\nmaps the twist ID (e.g. T102) to a choice and notes. Financial or reputation consequences\nare applied through the ledger or contract settlement.\nThe twist catalog supplies preparation and follow-up metadata. An optional objective created\nby a twist uses an ID such as twist-T016 in the secondaries array.\nhistory[].resolution: outcome (Completed, Failed, Terminated), month (9), paid (500\nsettlement SP), scrap (100 SP), rep (signed change, e.g. 1), notes (result narrative).\nOptional airDefenseOutcome (Complete success, Partial success, Temporary suppression,\nCapture intact, or Failure), radarDisabled (boolean), and airDefenseNotes describe carryover.\nhistory[].training[]: pilotId (pilot-lee), name (Lee), skill (gunnery or piloting for skill\ntraining), ability (ability name instead for SPA), abilityId (catalog ID, e.g. lucky),\nbefore/after (e.g. 4 and 3 for a rating), cost (SP), deployed (boolean).\nboard.options and board.published.options: traveling (travel offers out of 10, e.g. 6),\nmodel (standard or jumps), scale (e.g. 1), system (current system, e.g. Outreach).\nboard.published.seed is a nonnegative 32-bit integer used to reproduce the board.\ndraft: null or an unsigned board offer with id (generated offer ID), scale (1), grossTravel\n(300 SP), travels (true), base (original steps), steps (edited steps). base, steps,\nofferedSteps keys: pay, support, salvage, transport, command. Values are numeric indexes,\nnot percentages. A valid example is {pay:7,support:3,salvage:4,transport:7,command:8}.\nFor custom missions omit generated board metadata and use contract/brief.\n\nROSTERS\nformations[]: id (alpha-lance), name (Alpha Lance). Roster ID values use 1–72 letters,\ndigits, or hyphens and must be unique within that roster. Preserve IDs when renaming.\nvehicleRoster[]: id (unit-spider), unit (Spider SDR-5V), bv (622), scrap (100 SP),\nabilities (unit-specific notes), damage (condition notes), repair (status), notes (in-play\ntext), config (Prime when applicable), formationId (alpha-lance), pilotId (pilot-lee).\nOne pilot may be assigned to one unit. Leave pilotId or formationId out if unassigned.\nsheet is optional: path is the linked .ssw or .saw design relative to the library; repoId\nis the numeric repository ID or null. Example path Designs/Spider.ssw. Do not invent links\nor embed GitHub credentials. combat holds armor, internal, ammo, weapons, criticals maps;\nthe keys are record-sheet-specific and values are positive integer damage, use, or hit marks.\nPreserve these maps unless deliberately changing sheet tracking; omit for a fresh unit.\nspaPlatform is an optional platform override; spaDetected is the inferred platform. Codes\ninclude mech, proto, tracked, wheeled, hover, ground, vtol, naval, fighter, smallcraft,\naircraft, airship, animal, foot, mounted, infantry and ba.\npilotRoster[]: id (pilot-lee), name (Lee), gunnery (4), piloting (5), advance (1 skill\nadvance), experience (Regular), training (free text history), availability (Available),\nspecial (manually noted abilities), legacySpaSlots (1) and legacySpaPoints (2) account for\nthose manual abilities. spa[]: id (e.g. lucky), specialization (optional scope),\nrank (1; Lucky can be 1–4), acquired (YYYY-MM-DD), points (optional recorded SPA cost).\nspaRules: full (use full catalog), vehicles and other (allow those crews), all booleans;\niron (Iron Will point value, 1 or 2).\n\nFINANCIAL LEDGER\nfinancialLedger[]: date (YYYY-MM-DD), month (campaign month as text), event (display label),\nkind (optional: gain, spend, travel), cost (positive expense), cover (reimbursement),\npaid (income), rep (signed reputation change), notes (why it happened).\nFor example, off-contract travel: kind=travel, event=Off-contract travel, cost=300,\nnotes=Transit to Outreach. A sale for 200 SP uses paid=200 and kind=gain. An expense uses\ncost, never negative paid. To simulate monthly upkeep, add the appropriate ledger row and\nthen advance the campaign month. Normal upkeep is 500 SP per scale per month.\n\nBATTLEFIELD SUPPORT\nsupport: name (mission label), budget (numeric BSP or null), entries (purchased assets),\nplan (optional contract plan). entries[]: id (unique within loadout, e.g. support-1), asset\n(BSP catalog ID, e.g. asset-demolisher or strike-light-air-strike), grade (0 standard,\n1 veteran), cost (charged BSP), used (expended uses, starts at 0), carriedFrom (optional\nprior entry ID). Use existing catalog IDs; unknown ones are dropped on import.\nsupport.plan: id (contract/offer plan ID), name (Depot defense), length (contract months),\nstart (absolute campaign month), month (relative plan month starting at 1), months (object\nwhose keys are month numbers as strings). Each month uses name/budget/entries plus scale,\ndeployed (deployed BV), units (vehicleRoster IDs), pilots (pilotRoster IDs), confirmed\n(boolean). An unconfigured month can omit selections and start with confirmed=false.\nDeployment limit = 3000 BV per scale. Budget = 32 x scale plus one BSP per full 20 unused BV,\nwith bonus capped at the base. An archived supportPlan uses the same shape.\n";
 function write(model,{documented=false,bsp=[],spa=[]}={}) {
  const doc=document.implementation.createDocument('','mercenaryCompany');
  const root=doc.documentElement;
  root.setAttribute('version','1');
  if(documented){
   const comment=text=>root.append(doc.createComment('\n'+text.replace(/--/g,'- -')+'\n'));
   comment(exportGuide);
   if(bsp.length)comment('BSP ASSET IDS · standard/veteran listed costs where available\n'+bsp.join('\n'));
   if(spa.length)comment('SPECIAL PILOT ABILITY IDS\n'+spa.join('\n'));
  }
  function add(parent,key,value,depth=1) {
   if(value===undefined)return;
   if(documented)parent.append(doc.createTextNode('\n'+'  '.repeat(depth)));
   const node=doc.createElement('value');
   if(key!==null)node.setAttribute('name',key);
   const type=Array.isArray(value)?'array':value===null?'null':typeof value;
   if(type==='string'&&/[\u0000-\u0008\u000b-\u001f\ufffe\uffff]/.test(value)){node.setAttribute('type','string64');node.textContent=toBase64(encode.encode(value));parent.append(node);return;}
   node.setAttribute('type',type);
   if(type==='array')for(const item of value)add(node,null,item,depth+1);
   else if(type==='object')for(const key of Object.keys(value).sort())add(node,key,value[key],depth+1);
   else if(type!=='null')node.textContent=String(value);
   if(documented&&node.childElementCount)node.append(doc.createTextNode('\n'+'  '.repeat(depth)));
   parent.append(node);
  }
  const {pilots,roster,ledger,...rest}=model;
  add(root,null,{...rest,pilotRoster:pilots,vehicleRoster:roster,financialLedger:ledger,companyFinances:companyFinances(model)});
  if(documented)root.append(doc.createTextNode('\n'));
  const bytes=encode.encode('<?xml version="1.0" encoding="UTF-8"?>\n'+new XMLSerializer().serializeToString(doc));
  if(bytes.length>MAX_BYTES)throw Error('Company XML exceeds 750 KB. Export a JSON backup to keep this copy.');
  return bytes;
 }
 function read(bytes) {
  if(bytes.length>MAX_BYTES)throw Error('Company XML exceeds 750 KB.');
  const xml=decode.decode(bytes);
  if(/<!DOCTYPE|<!ENTITY/i.test(xml))throw Error('Company XML cannot contain a document type or entities.');
  const doc=new DOMParser().parseFromString(xml,'application/xml');
  const root=doc.documentElement;
  if(doc.querySelector('parsererror')||root?.tagName!=='mercenaryCompany'||root.getAttribute('version')!=='1'||root.children.length!==1)throw Error('Choose a Mercenaries company XML backup.');
  function value(node,depth) {
   if(depth>20||node.tagName!=='value')throw Error('Invalid company XML.');
   const children=[...node.children];
   const content=node.textContent;
   switch(node.getAttribute('type')){
    case 'array':return children.map(child=>value(child,depth+1));
    case 'object':{
     const names=children.map(child=>child.getAttribute('name'));
     if(names.some(name=>!name)||new Set(names).size!==names.length)throw Error('Invalid company XML fields.');
     return Object.fromEntries(children.map((child,index)=>[names[index],value(child,depth+1)]));
    }
    case 'string':if(!children.length)return content;break;
    case 'string64':if(!children.length)return decode.decode(fromBase64(content));break;
    case 'number':if(!children.length&&content.trim()&&Number.isFinite(Number(content)))return Number(content);break;
    case 'boolean':if(!children.length&&['true','false'].includes(content))return content==='true';break;
    case 'null':if(!children.length&&!content)return null;
   }
   throw Error('Invalid company XML field value.');
  }
  return value(root.firstElementChild,0);
 }
 function toBase64(bytes){
  let raw='';
  for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(raw);
 }
 const fromBase64=value=>Uint8Array.from(atob(value),c=>c.charCodeAt(0));
 const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
 return {MAX_BYTES,write,read,toBase64,fromBase64,hash};
})();
class PrivateCompanyRepository {
 constructor(repository,token,request=(...args)=>fetch(...args)){
  const name=repository.trim().replace(/^https:\/\/github\.com\//i,'').replace(/\/$/,'');
  if(!/^[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9_.-]+$/.test(name)||name.endsWith('/.')||name.endsWith('/..'))throw Error('Use a GitHub repository in owner/repository form.');
  if(!token.trim())throw Error('Enter a GitHub token with Contents read and write access.');
  this.name=name;this.token=token.trim();this.request=request;
 }
 async api(path, options={}){
  const response=await this.request('https://api.github.com/repos/'+this.name+path,{...options,cache:'no-store',redirect:'error',
   headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+this.token,'X-GitHub-Api-Version':'2022-11-28',...(options.body?{'Content-Type':'application/json'}:{})}});
  if(!response.ok){
   const messages={401:'GitHub session expired. Connect again.',403:'GitHub denied access. Check repository and token permissions.',409:'The GitHub copy changed. Local edits are safe.',422:'GitHub rejected the update. Check the branch or reload the company.'};
   const error=Error(messages[response.status]||'GitHub request failed ('+response.status+'). The local company is safe.');
   error.status=response.status;if(response.status===401)this.onUnauthorized?.();throw error;
  }
  return response.json();
 }
 async verify(){
  const info=await this.api('');
  if(!info.private)throw Error('Choose a private GitHub repository.');
  if(info.archived||info.permissions?.push===false)throw Error('This repository does not allow saves.');
  this.id=info.id;this.branch=info.default_branch;
 }
 path(path){return path.split('/').map(encodeURIComponent).join('/');}
 async list(){
  const root=await this.api('/git/trees/'+encodeURIComponent(this.branch));
  const companies=root.tree.find(item=>item.type==='tree'&&item.path==='companies');
  if(!companies)return [];
  const listing=await this.api('/git/trees/'+companies.sha+'?recursive=1');
  if(listing.truncated)throw Error('GitHub returned an incomplete company list.');
  return listing.tree.flatMap(item=>{
   const match=item.type==='blob'&&/^([^/]+)\/company\.xml$/i.exec(item.path);
   if(!match)return [];
   const folder=match[1];
   const name=folder;
   return [{path:'companies/'+item.path,name,folder,sha:item.sha}];
  }).sort((a,b)=>a.name.localeCompare(b.name)||a.folder.localeCompare(b.folder));
 }
 async read(path,ref){
  if(!/^companies\/([^/]+)\/company\.xml$/i.test(path))throw Error('Choose an XML company file.');
  try{
   const file=await this.api('/contents/'+this.path(path)+(ref?'?ref='+encodeURIComponent(ref):''));
   if(file.type!=='file'||file.encoding!=='base64'||file.size>CompanyXML.MAX_BYTES)throw Error('Choose a company XML file up to 750 KB.');
   return {sha:file.sha,bytes:CompanyXML.fromBase64(file.content)};
  }catch(error){if(error.status===404)return null;throw error;}
 }
 async manage(action,row,destination,bytes){
  await this.verify();
  // Read from a fixed commit so rename can update both paths atomically.
  const branch=await this.api('/git/ref/heads/'+this.path(this.branch));
  const parent=branch.object.sha;
  const source=await this.read(row.path,parent);
  if(!source||source.sha!==row.sha)throw Error('This backup changed. Review the refreshed list and try again.');
  if(destination&&await this.read(destination,parent))throw Error('That backup name already exists.');
  const request=(path,method,body)=>this.api('/contents/'+this.path(path),{
   method,body:JSON.stringify({message:action+' Mercenaries company backup',branch:this.branch,...body})
  });
  if(action==='delete'){
   await request(row.path,'DELETE',{sha:source.sha});return;
  }
  if(action==='overwrite'){
   const hash=await CompanyXML.hash(bytes);
   const saved=await request(row.path,'PUT',{sha:source.sha,content:CompanyXML.toBase64(bytes)});
   return {repoId:this.id,path:row.path,sha:saved.content.sha,hash};
  }
  if(action==='duplicate'){
   await request(destination,'PUT',{content:CompanyXML.toBase64(source.bytes)});return;
  }
  if(action!=='rename')throw Error('Unknown company backup action.');
  const commit=await this.api('/git/commits/'+parent);
  const next=await this.api('/git/trees',{method:'POST',body:JSON.stringify({base_tree:commit.tree.sha,tree:[
   {path:row.path,mode:'100644',type:'blob',sha:null},
   {path:destination,mode:'100644',type:'blob',sha:source.sha}
  ]})});
  const renamed=await this.api('/git/commits',{method:'POST',body:JSON.stringify({
   message:'Rename Mercenaries company backup',tree:next.sha,parents:[parent]
  })});
  await this.api('/git/refs/heads/'+this.path(this.branch),{method:'PATCH',body:JSON.stringify({sha:renamed.sha,force:false})});
 }
 async publishGlobalContracts(offers){
  await this.verify();
  const content=new TextEncoder().encode(JSON.stringify({version:1,offers}));
  if(!offers.length||offers.length>10||content.length>150000)throw Error('A global batch must contain 1–10 contracts and fit within 150 KB.');
  const path='contracts/'+crypto.randomUUID()+'.json';
  await this.api('/contents/'+this.path(path),{method:'PUT',body:JSON.stringify({
   message:'Publish global Mercenaries contracts',branch:this.branch,content:CompanyXML.toBase64(content)
  })});
 }
 async listGlobalContracts(){
  await this.verify();
  const root=await this.api('/git/trees/'+encodeURIComponent(this.branch));
  const folder=root.tree.find(item=>item.type==='tree'&&item.path==='contracts');
  if(!folder)return [];
  const tree=await this.api('/git/trees/'+folder.sha);
  if(tree.truncated)throw Error('GitHub returned an incomplete global contracts list.');
  const files=tree.tree.filter(item=>item.type==='blob'&&/^[a-z0-9-]+\.json$/i.test(item.path)&&item.size<=150000);
  const packets=[];
  for(let offset=0;offset<files.length;offset+=8){
   const batch=await Promise.all(files.slice(offset,offset+8).map(async file=>{
    const blob=await this.api('/git/blobs/'+file.sha);
    if(blob.encoding!=='base64')return [];
    try{
     const packet=JSON.parse(new TextDecoder().decode(CompanyXML.fromBase64(blob.content)));
     return packet.version===1&&Array.isArray(packet.offers)?packet.offers.slice(0,10):[];
    }catch{return [];}
   }));
   packets.push(...batch.flat());
  }
  return packets;
 }
 async exchange(base,path,bytes,allowCreate){
  await this.verify();
  if(base&&base.repoId!==this.id)throw Error('This company is linked to another repository. Use Load or disconnect its link first.');
  const localHash=await CompanyXML.hash(bytes);
  const current=await this.read(path);
  if(!current&&base)throw Error('The GitHub company was removed. Your local copy is safe.');
  if(!current&&!allowCreate)throw Error('Use Save once to create the GitHub company file.');
  const remote=(sha,hash)=>({repoId:this.id,path,sha,hash});
  if(current){
   const remoteHash=await CompanyXML.hash(current.bytes);
   if(remoteHash===localHash)return {remote:remote(current.sha,localHash)};
   if(!base||current.sha!==base.sha){
    if(base&&localHash===base.hash)return {pull:current.bytes,remote:remote(current.sha,remoteHash)};
    const conflict=Error('Both copies changed. Local edits are safe. Export a backup before loading the GitHub copy.');
    conflict.conflict=true;throw conflict;
   }
   if(localHash===base.hash)return {remote:base};
  }
  await this.verify();
  const saved=await this.api('/contents/'+this.path(path),{method:'PUT',body:JSON.stringify({
   message:'Save Mercenaries company snapshot',branch:this.branch,content:CompanyXML.toBase64(bytes),...(current?{sha:current.sha}:{})})});
  return {remote:remote(saved.content.sha,localHash)};
 }
}
