const SpecialPilotAbilities=(()=>{
const catalog=[{"id":"animal-mimicry","name":"Animal Mimicry","points":2,"eligible":"Qualifying ’Mechs, ProtoMechs","page":72,"summary":"−1 to quadruped PSRs, reduced movement costs in woods and jungle, and improved intimidation. Requires an appropriate animal-like design."},{"id":"antagonizer","name":"Antagonizer","points":3,"eligible":"Any","page":73,"summary":"Instead of attacking, attempts a PSR at +4 against an enemy within 10 hexes and LOS. Success enrages the enemy, forcing it to pursue and target the user."},{"id":"blood-stalker","name":"Blood Stalker","points":2,"eligible":"Any","page":73,"summary":"−1 to ranged attacks against a designated enemy; +2 against other enemies until that target is defeated or withdraws."},{"id":"cluster-hitter","name":"Cluster Hitter","points":2,"eligible":"Any","page":73,"summary":"+1 on cluster rolls, or concentrates a cluster weapon attack into an aimed location using Marksman restrictions. Incompatible with Oblique Attacker and Sandblaster."},{"id":"combat-intuition","name":"Combat Intuition","points":3,"eligible":"Any","page":73,"summary":"Takes one point of pilot damage to act last or preempt a selected enemy during the following turn. Damage from preemptive attacks applies immediately."},{"id":"cross-country","name":"Cross-Country","points":2,"eligible":"Ground combat vehicles","page":73,"summary":"Treats water as one depth shallower. Allows vehicles to enter normally prohibited woods, rough and rubble terrain at twice the normal ’Mech movement cost."},{"id":"demoralizer","name":"Demoralizer","points":3,"eligible":"Any","page":74,"summary":"Instead of attacking, attempts a PSR at +4 against an enemy within 10 hexes and LOS. Success restricts enemy movement and imposes a +1 attack penalty against the user next turn."},{"id":"dodge","name":"Dodge","points":2,"eligible":"’Mechs, ProtoMechs","page":74,"summary":"Opposes incoming physical attacks with a PSR. The attack misses if the defender's margin of success exceeds the attacker's."},{"id":"dust-off","name":"Dust-Off","points":2,"eligible":"VTOLs, qualifying aircraft and spacecraft","page":74,"summary":"Enables vertically capable aircraft to land, hover and take off in wooded terrain through successful PSRs."},{"id":"eagle-s-eyes","name":"Eagle's Eyes","points":2,"eligible":"Any","page":74,"summary":"Provides an effective one-hex active probe or increases an existing probe's range by one hex. Improves detection and avoidance of traps."},{"id":"environmental-specialist","name":"Environmental Specialist","points":2,"eligible":"Any","page":74,"summary":"Halves movement and piloting penalties from a chosen environmental condition, rounded down. Provides −1 to attacks under qualifying conditions."},{"id":"fist-fire","name":"Fist Fire","points":2,"eligible":"’Mechs, ProtoMechs","page":75,"summary":"After a successful punch or melee weapon attack, fires an eligible arm-mounted weapon at −1 to hit, striking the same location if successful. Requires fully functional arm actuators."},{"id":"foot-cavalry","name":"Foot Cavalry","points":1,"eligible":"Conventional foot infantry","page":75,"summary":"+1 MP, reduced difficult terrain penalties and permits move-or-fire infantry to move and fire in the same turn."},{"id":"forward-observer","name":"Forward Observer","points":1,"eligible":"Any","page":75,"summary":"Improves indirect fire when acting as the spotter."},{"id":"golden-goose","name":"Golden Goose","points":3,"eligible":"VTOLs, fighters, small craft","page":75,"summary":"−1 on air-to-ground strikes, −2 on bombing attacks and reduces bomb scatter by two hexes."},{"id":"ground-hugger","name":"Ground-Hugger","points":2,"eligible":"VTOLs, fighters, small craft","page":75,"summary":"−1 on strafing and striking attacks. Permits double strafing or striking runs."},{"id":"heavy-horse","name":"Heavy Horse","points":2,"eligible":"Beast-mounted infantry","page":75,"summary":"+50% damage, rounded down, at the cost of 1 MP."},{"id":"heavy-lifter","name":"Heavy Lifter","points":1,"eligible":"’Mechs","page":76,"summary":"Increases lifting, carrying, dragging and throwing capabilities by 50%."},{"id":"hopper","name":"Hopper","points":1,"eligible":"’Mechs","page":76,"summary":"Can remain standing after losing a leg by passing required PSRs. If successful, retains 2 running MP."},{"id":"hot-dog","name":"Hot Dog","points":2,"eligible":"’Mechs, aerospace fighters","page":76,"summary":"−1 to checks for shutdown, ammunition explosions and other overheating effects."},{"id":"human-tro","name":"Human TRO","points":1,"eligible":"Any","page":76,"summary":"Recognizes variants of a selected unit category and gains +1 on determining critical hit rolls."},{"id":"iron-will","name":"Iron Will","points":1,"eligible":"Any","page":76,"summary":"Imposes +2 on enemy psychological attack checks and provides −2 on qualifying morale checks."},{"id":"jumping-jack","name":"Jumping Jack","points":2,"eligible":"’Mech, ProtoMech","page":76,"summary":"Reduces the jumping attacker modifier from +3 to +1."},{"id":"light-horseman","name":"Light Horseman","points":2,"eligible":"Beast-mounted infantry","page":76,"summary":"+1 MP and reduced movement penalties in woods and rough terrain."},{"id":"lucky","name":"Lucky","points":1,"eligible":"Any","page":77,"summary":"One reroll of a failed attack or PSR per purchased point, per scenario. Cannot reroll the same check twice or reroll initiative, critical hits or morale."},{"id":"maneuvering-ace","name":"Maneuvering Ace","points":2,"eligible":"Non-infantry","page":77,"summary":"Enables lateral shifts for bipeds and cruising VTOLs; reduces lateral shift costs for quads. Provides −1 on checks against skidding, sideslipping and loss of control."},{"id":"marksman","name":"Marksman","points":2,"eligible":"Any","page":77,"summary":"May make an aimed shot while stationary, firing only one weapon and making no physical attacks. Active targeting computer or enhanced imaging gives a further −2."},{"id":"melee-master","name":"Melee Master","points":2,"eligible":"’Mechs, ProtoMechs","page":77,"summary":"Grants an additional punch, kick, club or hatchet attack. Doubles ProtoMech frenzy damage."},{"id":"melee-specialist","name":"Melee Specialist","points":1,"eligible":"’Mechs, ProtoMechs","page":77,"summary":"−1 to hit and +1 damage on physical attacks."},{"id":"multi-tasker","name":"Multi-Tasker","points":2,"eligible":"Any","page":78,"summary":"Reduces secondary target penalties by 1."},{"id":"natural-grace","name":"Natural Grace","points":3,"eligible":"’Mechs, ProtoMechs","page":78,"summary":"Improved torso twisting, arm flipping, reduced terrain costs and −1 on several types of PSRs. Provides additional benefits when combined with certain other SPAs."},{"id":"oblique-artilleryman","name":"Oblique Artilleryman","points":1,"eligible":"Any","page":78,"summary":"Increases artillery range by 10% and reduces scatter by two hexes."},{"id":"oblique-attacker","name":"Oblique Attacker","points":1,"eligible":"Any","page":78,"summary":"−1 to indirect attacks and permits indirect fire without a spotter."},{"id":"range-master","name":"Range Master","points":2,"eligible":"Any","page":78,"summary":"Exchanges the short-range modifier with that of a selected longer range band."},{"id":"ride-the-wash","name":"Ride the Wash","points":4,"eligible":"Airborne units except airships","page":79,"summary":"Improves aerial maneuverability and can disrupt other aircraft using wake turbulence."},{"id":"sandblaster","name":"Sandblaster","points":2,"eligible":"Any","page":79,"summary":"Selected cluster weapon gains +4 on cluster rolls at short range, +3 at medium, and +2 at long or extreme."},{"id":"shaky-stick","name":"Shaky Stick","points":2,"eligible":"Airborne units","page":79,"summary":"+1 to attacks directed against the aircraft from ground units during air-to-ground attacks."},{"id":"sharpshooter","name":"Sharpshooter","points":4,"eligible":"Any","page":79,"summary":"Functions similarly to Marksman, but a successful aimed shot also triggers an additional critical hit check, even through armor."},{"id":"slugger","name":"Slugger","points":1,"eligible":"’Mechs","page":80,"summary":"Uses improvised clubs one-handed, permitting weapons in the other arm and torso to fire. Incompatible with Zweihander."},{"id":"sniper","name":"Sniper","points":3,"eligible":"Any","page":80,"summary":"Range modifiers become +1 medium, +2 long and +3 extreme."},{"id":"speed-demon","name":"Speed Demon","points":2,"eligible":"Any","page":80,"summary":"+1 running/flanking MP or +2 sprinting MP when making no weapon or physical attacks that turn."},{"id":"stand-aside","name":"Stand-Aside","points":1,"eligible":"Any","page":80,"summary":"Allows a PSR to move through an enemy-occupied hex. Modifiers depend on relative weight classes."},{"id":"street-fighter","name":"Street Fighter","points":2,"eligible":"’Mechs, ProtoMechs","page":80,"summary":"Resolves physical attacks during the Weapon Attack Phase rather than the Physical Attack Phase. Normal limb restrictions apply."},{"id":"swordsman","name":"Swordsman","points":2,"eligible":"’Mechs, ProtoMechs","page":80,"summary":"Uses a mounted melee weapon to perform an aimed attack or an armor-piercing strike. The latter receives +2 to hit but grants an additional critical check."},{"id":"tactical-genius","name":"Tactical Genius","points":3,"eligible":"Any","page":80,"summary":"Force commander may reroll initiative. The second result must be accepted."},{"id":"terrain-drag-racer","name":"Terrain Master · Drag Racer","points":3,"eligible":"Tracked and wheeled combat vehicles","page":81,"summary":"+1 cruising, +2 flanking and +3 sprinting MP on paved or icy surfaces. −2 driving checks on those surfaces."},{"id":"terrain-forest-ranger","name":"Terrain Master · Forest Ranger","points":3,"eligible":"Non-airborne","page":81,"summary":"Reduced woods and jungle movement costs. Improved jungle PSRs and additional cover while walking/cruising."},{"id":"terrain-frogman","name":"Terrain Master · Frogman","points":3,"eligible":"’Mechs, ProtoMechs","page":81,"summary":"Reduced underwater movement costs and −1 submerged PSRs."},{"id":"terrain-mountaineer","name":"Terrain Master · Mountaineer","points":3,"eligible":"Non-airborne","page":81,"summary":"Reduced movement costs for elevation changes, rubble and rough terrain; improved associated PSRs."},{"id":"terrain-nightwalker","name":"Terrain Master · Nightwalker","points":3,"eligible":"Non-airborne","page":81,"summary":"Eliminates darkness-related movement penalties when walking/cruising; reduces them at faster speeds. Does not improve Gunnery."},{"id":"terrain-swamp-beast","name":"Terrain Master · Swamp Beast","points":3,"eligible":"Non-airborne","page":81,"summary":"Reduced mud and swamp movement costs and improved PSRs, including bogging checks. Can create additional defensive cover."},{"id":"urban-guerrilla","name":"Urban Guerrilla","points":1,"eligible":"Conventional infantry, battle armor","page":82,"summary":"Improved urban protection, eliminates double damage from vehicular weapons against exposed infantry and can summon local infantry support once per scenario."},{"id":"weapon-specialist","name":"Weapon Specialist","points":3,"eligible":"Any","page":82,"summary":"−2 to hit with one specific weapon type selected when acquiring the ability."},{"id":"wind-walker","name":"Wind Walker","points":2,"eligible":"Airborne units","page":82,"summary":"Improved atmospheric maneuvering and landing checks."},{"id":"zweihander","name":"Zweihander","points":2,"eligible":"’Mechs","page":82,"summary":"Two-handed melee attack adds 1 damage per 10 full tons of attacker weight, doubled with active TSM. Risks critical damage to the attacking arm or arms."}];

 const byId=new Map(catalog.map(ability=>[ability.id,ability]));
 const platforms={
  '':'Infer from linked design',mech:'BattleMech',animal:'Animal-like BattleMech',proto:'ProtoMech',
  tracked:'Tracked vehicle',wheeled:'Wheeled vehicle',hover:'Hover vehicle',ground:'Other ground vehicle',naval:'Naval vehicle',
  vtol:'VTOL',fighter:'Aerospace fighter',smallcraft:'Small craft',aircraft:'Other aircraft',airship:'Airship',
  foot:'Foot infantry',mounted:'Beast-mounted infantry',infantry:'Other infantry',ba:'Battle armor'
 };
 const defaults=()=>({full:true,vehicles:true,other:true,iron:1});
 const restoreSettings=value=>({full:value?.full!==false,vehicles:value?.vehicles!==false,other:value?.other!==false,iron:value?.iron===2?2:1});
 const settingsFields=[['full','Full Campaign Operations catalog'],['vehicles','Vehicle crews'],['other','Infantry and aerospace crews']];
 const specializations={'human-tro':'Unit category','environmental-specialist':'Environmental condition',
  'range-master':'Range band','sandblaster':'Cluster weapon type','weapon-specialist':'Weapon type'};
 const incompatible=[['cluster-hitter','oblique-attacker'],['cluster-hitter','sandblaster'],['slugger','zweihander']];
 const vehicles=['tracked','wheeled','hover','ground','naval','vtol'];
 const infantry=['foot','mounted','infantry','ba'];
 const airborne=['vtol','fighter','smallcraft','aircraft','airship'];
 function inspectDesign(unit){
  if(unit.localName==='mech')return 'mech';
  const motive=(unit.getAttribute('motive')||unit.querySelector('motive')?.getAttribute('type')||'').toLowerCase();
  return ['vtol','tracked','wheeled','hover'].find(type=>motive.includes(type))||
   (/naval|hydrofoil|submarine/.test(motive)?'naval':/airship/.test(motive)?'airship':'ground');
 }
 function unitPlatform(unit){
  return unit?.spaPlatform||unit?.spaDetected||
   (/\.ssw$/i.test(unit?.sheet?.path||'')?'mech':/\.saw$/i.test(unit?.sheet?.path||'')?'ground':'');
 }
 function restoreAbilities(source){
  if(!Array.isArray(source))return [];
  const seen=new Set();
  return source.slice(0,40).flatMap(item=>{
   if(!item||!byId.has(item.id)||seen.has(item.id))return [];
   seen.add(item.id);
   return [{id:item.id,specialization:typeof item.specialization==='string'?item.specialization.trim().slice(0,100):'',
    rank:item.id==='lucky'?Math.max(1,Math.min(4,Math.floor(Number(item.rank)||1))):1,
    acquired:/^\d{4}-\d\d-\d\d$/.test(item.acquired||'')?item.acquired:'',points:Number.isInteger(item.points)&&item.points>=1&&item.points<=6?item.points:undefined}];
  });
 }
 function points(ability,rules){return ability.id==='iron-will'?rules.iron:ability.points;}
 function limits(pilot){
  const values=[pilot.gunnery,pilot.piloting];
  const average=values.every(value=>value!==undefined&&value!==null&&value!==''&&Number.isInteger(Number(value))&&Number(value)>=0)?
   Math.floor(values.reduce((sum,value)=>sum+Number(value),0)/2):Infinity;
  return average<=1?{slots:3,points:6}:average<=3?{slots:2,points:4}:{slots:1,points:2};
 }
 function fitsUnit(ability,platform,rules){
  if(vehicles.includes(platform)&&!rules.vehicles)return false;
  if((infantry.includes(platform)||airborne.includes(platform))&&!rules.other)return false;
  const rule=ability.eligible.toLowerCase();
  if(rule==='any')return true;
  if(!platform)return false;
  if(rule.includes('animal'))return ['animal','proto'].includes(platform);
  if(rule==='non-infantry')return !infantry.includes(platform);
  if(rule==='non-airborne')return !airborne.includes(platform);
  if(rule.includes('tracked and wheeled'))return ['tracked','wheeled'].includes(platform);
  if(rule.includes('ground combat'))return ['ground','tracked','wheeled','hover'].includes(platform);
  if(rule.includes('airborne units except'))return airborne.includes(platform)&&platform!=='airship';
  if(rule==='airborne units')return airborne.includes(platform);
  if(rule.includes('vtol'))return ['vtol','fighter','smallcraft'].includes(platform)||(ability.id==='dust-off'&&platform==='aircraft');
  if(rule.includes('foot infantry'))return platform==='foot';
  if(rule.includes('beast-mounted'))return platform==='mounted';
  if(rule.includes('battle armor'))return infantry.includes(platform);
  if(rule.includes('mech')){
   if(['mech','animal'].includes(platform))return true;
   if(rule.includes('protomech')&&platform==='proto')return true;
   return rule.includes('fighters')&&platform==='fighter';
  }
  return false;
 }
 function choices(pilot,unit,rules){
  const options=[];
  const acquired=pilot.spa||[];
  const manual=Boolean(pilot.special?.trim());
  if(manual&&(!/^\d+$/.test(pilot.legacySpaSlots??'')||!/^\d+$/.test(pilot.legacySpaPoints??'')))return options;
  const maximum=limits(pilot);
  const count=acquired.length+(manual?Number(pilot.legacySpaSlots):0);
  const used=acquired.reduce((total,item)=>total+(item.points??(item.id==='lucky'?item.rank:points(byId.get(item.id),rules))),0)+(manual?Number(pilot.legacySpaPoints):0);
  for(const ability of catalog){
   if(!fitsUnit(ability,unitPlatform(unit),rules))continue;
   const existing=acquired.find(item=>item.id===ability.id);
   if(existing&&ability.id!=='lucky')continue;
   if(!existing&&count>=maximum.slots)continue;
   if(incompatible.some(pair=>pair.includes(ability.id)&&acquired.some(item=>item.id!==ability.id&&pair.includes(item.id))))continue;
   if(ability.id==='lucky'){
    for(let rank=1;rank<=4-(existing?.rank||0)&&rank<=maximum.points-used;rank++){
     options.push({key:'spa:lucky:'+rank,ability,points:rank,rank:(existing?.rank||0)+rank,existing});
    }
   }else{
    const cost=points(ability,rules);
    if(cost<=maximum.points-used)options.push({key:'spa:'+ability.id,ability,points:cost,rank:1});
   }
  }
  return options;
 }
 function summarize(pilot){
  if(!pilot)return '';
  const owned=(pilot.spa||[]).map(item=>{
   const ability=byId.get(item.id);
   return [ability?.name,item.specialization,item.id==='lucky'?item.rank+' uses':''].filter(Boolean).join(' · ');
  });
  return [pilot.special,...owned].filter(Boolean).join('; ');
 }
 return {catalog,platforms,defaults,restoreSettings,settingsFields,specializations,inspectDesign,restoreAbilities,choices,summarize,limits};
})();
