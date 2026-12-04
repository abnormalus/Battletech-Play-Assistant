'use strict';
// Approximate system locations from the supplied January 3063 map (light-years relative to Terra).
// Aurigan coordinates absent from that map supplement it from MegaMek Data (C) 2025 The MegaMek Team.
// https://github.com/MegaMek/mm-data/tree/main/data/universe/planetary_systems/canon_systems
// Supplemental coordinates are rounded. CC BY-NC-SA 4.0: https://creativecommons.org/licenses/by-nc-sa/4.0/
const ContractGeography=(()=>{
 const systems=[
  ["Mechdur",112,-423,"aurigan"],
  ["Coromodir",92,-467,"aurigan"],
  ["Weldry",74,-417,"aurigan"],
  ["Panzyr",87,-430,"aurigan"],
  ["Smithon",126,-433,"aurigan"],
  ["Artru",166,-470,"aurigan"],
  ["Guldra",114,-461,"aurigan"],
  ["Tyrlon",116,-446,"aurigan"],
  ["Detroit",21,-448,"aurigan"],
  ["Herotitus",60,-426,"aurigan"],
  ["Brinton",135,-412,"aurigan"],
  ["Taurus",197,-389,"taurian"],
  ["Samantha",196,-379,"taurian"],
  ["Pinard",172,-385,"taurian"],
  ["Sterope",262,-404,"taurian"],
  ["Canopus IV",-145,-391,"canopian"],
  ["Thurrock",-74,-376,"canopian"],
  ["Joppa",-27,-438,"canopian"],
  ["Alphard",-406,-298,"marian"],
  ["Circinus",-389,-69,"circinus"],
  ["Illyria",-435,-176,"illyrian"],
  ["Lothario",-471,-185,"lothian"],
  ["Tortuga",652,-234,"tortuga"],
  ["Randis",621,-340,"independent"],
  ["Tharkad",-214,148,"steiner"],
  ["Coventry",-259,216,"steiner"],
  ["Hesperus II",-126,44,"steiner"],
  ["Arc-Royal",-167,231,"steiner"],
  ["Skye",-62,57,"steiner"],
  ["Donegal",-184,156,"steiner"],
  ["Sudeten",-86,288,"steiner"],
  ["Galatea",-56,32,"steiner"],
  ["New Avalon",262,-113,"davion"],
  ["New Syrtis",229,-289,"davion"],
  ["Robinson",228,-9,"davion"],
  ["Kathil",167,-150,"davion"],
  ["Kentares",149,-13,"davion"],
  ["Tikonov",99,-44,"davion"],
  ["Sian",4,-230,"liao"],
  ["Capella",35,-173,"liao"],
  ["St. Ives",98,-208,"liao"],
  ["Atreus",-193,-165,"marik"],
  ["Irian",-46,-55,"marik"],
  ["Marik",-82,-77,"marik"],
  ["Oriente",-78,-213,"marik"],
  ["Andurien",-44,-315,"marik"],
  ["Luthien",164,247,"kurita"],
  ["Dieron",19,18,"kurita"],
  ["Benjamin",120,131,"kurita"],
  ["New Samarkand",358,247,"kurita"],
  ["Rasalhague",31,384,"rasalhague"],
  ["Gunzburg",9,286,"rasalhague"],
  ["Alshain",55,275,"rasalhague"],
  ["Terra",0,0,"central"],
  ["Outreach",-11,-37,"central"],
  ["Northwind",31,-5,"central"],
  ["Bryant",12,-12,"central"],
  ["Alpheratz",497,150,"outworlds"],
  ["Oberon VI",-114,468,"oberon"]
 ].map(([name,x,y,region])=>({name,x,y,region}));
 const key=value=>String(value||'').trim().split(',')[0].toLowerCase().replace(/[.’']/g,'').replace(/[-\s]+/g,'');
 const byName=new Map(systems.map(system=>[key(system.name),system]));
 byName.set('canopus',byName.get('canopusiv'));
 const find=name=>byName.get(key(name));
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const nearest=(origin,region)=>systems.filter(system=>system!==origin&&(!region||system.region===region))
  .sort((a,b)=>distance(origin,a)-distance(origin,b));
 const states={
  aurigan:['Aurigan Coalition','periphery',3],taurian:['Taurian Concordat','periphery',3],canopian:['Magistracy of Canopus','periphery',3],
  marian:['Marian Hegemony','periphery',3],circinus:['Circinus Federation','periphery',3],illyrian:['Illyrian Palatinate','periphery',2],
  lothian:['Lothian League','periphery',2],tortuga:['Pirates of Tortuga','irregular',2],oberon:['Oberon Confederation','periphery',3],
  outworlds:['Outworlds Alliance','periphery',2],independent:['Independent Periphery Worlds','periphery',4],
  steiner:['House Steiner','inner',4],davion:['House Davion','inner',4],liao:['Capellan Confederation','inner',3],
  marik:['Free Worlds League','inner',3],kurita:['Draconis Combine','inner',1],rasalhague:['Free Rasalhague Republic','inner',2,3034],
  central:['ComStar','independent',2]
 };
 const intelligence={steiner:'LIC',davion:'MIIO',liao:'Maskirovka',marik:'SAFE',kurita:'ISF',central:'ROM'};
 const corporate={
  steiner:['Defiance Industries','Nashan Diversified'],davion:['General Motors','Kallon Industries'],
  marik:['Irian BattleMechs Unlimited','Kali Yama Weapons Industries'],liao:['Ceres Metals Industries','Hellespont Industries'],
  kurita:['Luthien Armor Works','Independence Weaponry'],taurian:['Vandenberg Mechanized Industries'],
  canopian:['Majesty Metals and Manufacturing']
 };
 const label=(region,year)=>region==='steiner'?(year>=3057?'Lyran Alliance':'Lyran Commonwealth'):
  region==='davion'?(year>=3028?'Federated Commonwealth':'Federated Suns'):states[region]?.[0]||'';
 const parent=(region,year)=>['steiner','davion'].includes(region)&&year>=3028&&year<3057?'Federated Commonwealth':label(region,year);
 const southern=new Set(['aurigan','taurian','canopian']);
 function employers(destination,type,track,year,random){
  const region=destination.region;
  const reach=new Map([[region,0]]);
  for(const system of nearest(destination)){
   const separation=distance(destination,system);
   if(separation>220)break;
   if(!reach.has(system.region))reach.set(system.region,separation);
  }
  const nearby=[...reach.keys()];
  const weighted=items=>{
   let ticket=random()*items.reduce((sum,item)=>sum+item[1],0);
   for(const [value,weight] of items){ticket-=weight;if(ticket<0)return value;}
   return items.at(-1)?.[0];
  };
  const pick=items=>items[Math.floor(random()*items.length)];
  const government=(category,exclude)=>weighted(nearby.flatMap(id=>{
   const state=states[id];
   if(!state||state[1]!==category||(state[3]&&year<state[3])||id===exclude)return [];
   if(id==='kurita'&&!/covert|defen|relief|security/i.test(type))return [];
   return [[id,state[2]*(id===region?3:1/(1+reach.get(id)/100))]];
  }));
  const local=track==='Defend'?['Planetary Government','Planetary Militia','Regional Governor']:
   ['Planetary Government','Local Noble House','Regional Governor','Merchant Consortium'];
  const companies=[...(corporate[region]||[]),'Local Mining Corporation','Local Manufacturing Corporation','Interstellar Shipping Corporation'];
  const periphery=government('periphery'),inner=government('inner');
  const south=southern.has(region);
  const category=weighted([
   ['local',south?30:35],['periphery',periphery?(south?25:12):0],['corporate',20],['inner',inner?(south?10:25):0],
   ['mercenary',5],['irregular',5],['intelligence',nearby.some(id=>intelligence[id])?3:0],['independent',2]
  ]);
  let employer,affiliation='',stateId;
  if(type==='Steiner Assault Cadre'){
   employer='House Steiner';affiliation=parent('steiner',year);stateId='steiner';
  }else if(type==='Train Militia'){
   employer='Planetary Militia';affiliation=parent(region,year);
  }else if(type==='Prototype Field Trial'||category==='corporate'){
   employer=pick(type==='Prototype Field Trial'?[...(corporate[region]||[]),'Local Manufacturing Corporation']:companies);
   affiliation=parent(region,year);
  }else if(category==='periphery'||category==='inner'){
   stateId=category==='periphery'?periphery:inner;
   employer=states[stateId][0];affiliation=parent(stateId,year);
   if(employer===affiliation)affiliation='';
  }else if(category==='intelligence'){
   stateId=nearby.find(id=>intelligence[id]);employer=intelligence[stateId];affiliation=parent(stateId,year);
  }else if(category==='mercenary')employer='Rival Mercenary Company';
  else if(category==='irregular')employer=pick(['Anonymous Intermediary','Smuggling Organization','Pirate Warlord']);
  else if(category==='independent')employer=pick(['Independent Scientific Organization','Humanitarian Organization','Local Resistance Movement']);
  else {employer=pick(local);affiliation=parent(region,year);}
  const own=parent(stateId||region,year);
  const adversaries=nearby.filter(id=>id!==stateId&&id!==region&&parent(id,year)!==own&&states[id]?.[1]!=='independent'&&(!states[id]?.[3]||year>=states[id][3]));
  const opfor=adversaries.length&&random()<.35?label(pick(adversaries),year):
   pick(['Independent raiders','Independent planetary force','Rival mercenary command']);
  return {employer,parentFaction:affiliation,opforFaction:opfor};
 }
 return {systems,find,distance,nearest,employers};
})();
