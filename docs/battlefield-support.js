const BattlefieldSupport=(()=>{
const targetBuildings=[
 {"id":"objective-medium-industrial","name":"Objective: Medium Industrial","mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":8,"th":10,"specials":"Immobile"},
 {"id":"objective-small-military","name":"Objective: Small Military","mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":8,"th":8,"specials":"Immobile"},
 {"id":"objective-medium-military","name":"Objective: Medium Military","mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":9,"th":12,"specials":"Immobile"},
 {"id":"objective-hardened-military","name":"Objective: Hardened Military","mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":11,"th":15,"specials":"Immobile"},
 {"id":"objective-large-industrial","name":"Objective: Large Industrial","mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":10,"th":15,"specials":"Immobile"},
 {"id":"objective-large-military","name":"Objective: Large Military","mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":10,"th":18,"specials":"Immobile"},
 {"id":"objective-large-hardened-military","name":"Objective: Large Hardened Military","mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":12,"th":20,"specials":"Immobile"},
 {"id":"reference-destroy-check","name":"Destroy Check Table","checkTable":true,"notes":"Roll 2D6 + modifier. If the total equals or exceeds the current check, the building is destroyed. Otherwise, reduce the current check by 1."}
].map(card=>({...card,kind:"Target Buildings",homebrew:true,printOnly:true}));
const abilityReferences=[
 {"id":"reference-bsp-abilities-1","name":"Fire support","kind":"BSP Abilities","printOnly":true,"abilities":[["IF X · Indirect Fire","Replaces the normal attack. Spend no MP and lose your TMM. With a spotter, fire at 7/14/21. A hit deals X groups of 5 damage. Roll each location separately."],["AA · Anti-Aircraft (Homebrew)","−2 attack TN against eligible airborne targets. Jumping BattleMechs and grounded aircraft are ineligible. AA grants no automatic interception of off-map strikes."],["CS · Crit-Seeker","+1 on the Determining Critical Hits Table when the asset earns a roll."],["Spotter","Counts as stationary when spotting for indirect fire or an Artillery Strike."],["No Turret","Attack only into the BattleMech forward firing arc."]],"notes":"Mercenaries rulebook, pp. 7–9."},
 {"id":"reference-bsp-abilities-2","name":"Artillery and TAG","kind":"BSP Abilities","printOnly":true,"abilities":[["Artillery LT / TH · Long Tom / Thumper","Fire once every other turn, into the front arc, at TN 8. Record the hex secretly. The strike lands next turn. No preset hexes or friendlies in the intended blast. Fire or move. Firing removes TMM. Halve scatter distance, round up, and reroll directions that put the blast center on or behind the firer. No Veteran upgrade."],["Arrow X · Arrow IV","Declare now, choose a friendly TAG hit anywhere on the map after other attacks. Each launcher rolls unmodified 4+ on 2D6 against the same target. Deals 20 AE to the target and 5 AE to others in its hex. No scatter. May move, but replaces other fire."],["TAG · Target Acquisition Gear","A weapon hit spots the target for indirect fire as a stationary spotter and qualifies it for Arrow IV that turn."]],"notes":"Mercenaries rulebook, pp. 8–10."},
 {"id":"reference-bsp-abilities-3","name":"Electronics and armor","kind":"BSP Abilities","printOnly":true,"abilities":[["AMS · Anti-Missile System","Missile cluster roll against this asset takes −4, minimum 2."],["ECM X · Electronic Countermeasures","Guardian ECM effects within X hexes. Purchase limit: one ECM asset per support level. Use BMM or Total Warfare. The unnumbered card entry gives no radius."],["PRB · Probe","No effect under standard BSP rules. Radar objectives use the printed PRB radius (PRB4 = 4 hexes). Hostile ECM can suppress it."],["RFA · Reflective Armor","Laser-reflective armor. No effect under these BSP rules."],["TC · Targeting Computer","Improved Skill is already reflected in both printed ratings."]],"notes":"Mercenaries rulebook, pp. 8–10."},
 {"id":"reference-bsp-abilities-4","name":"Infantry and transport","kind":"BSP Abilities","printOnly":true,"abilities":[["AI · Anti-Infantry","An AI hit doubles degradation to 2 if conventional infantry survives its Destroy Check. AI(M) applies standard AI at medium range only. Short and long range attacks resolve normally."],["APC X · Armored Personnel Carrier","Carry X Foot or Jump infantry. Board or deploy in the same hex at end of Movement. Riders are out of play and lost with the carrier. On deployment: no attack, TMM +0."],["Mechanized","Ride a friendly OmniMech as APC1. If it’s destroyed, take 35 damage in its final hex. An illegal hex destroys the armor."],["Nimble","No facing, facing-change MP cost, or rear damage."],["Swarm","An adjacent hit adds 1 group for infantry or 2 for battle armor. Targets: ’Mechs, emplacements and non-VTOL vehicles. Battle armor can also swarm conventional infantry."]],"notes":"Mercenaries rulebook, pp. 7–9."},
 {"id":"reference-bsp-abilities-5","name":"Command and medical","kind":"BSP Abilities","printOnly":true,"abilities":[["Commander","+1 initiative for friendly non-assets, with no stacking. Once per game per Commander, give one unit +1 to all long ranges for the turn, +1 Running MP, ignore its next planetary-condition roll, or ease its weather one step for the turn."],["MASH · Mobile Army Surgical Hospital","Optional. Per level, treat up to 2 friendly MechWarriors or conventional infantry in or adjacent to its hex that did not attack. End Phase: roll 7+ on 2D6 to heal one MechWarrior hit, or restore up to 2 infantry Check, capped at its starting value."],["MFB · Mobile Field Base","Campaign repair support. The Mercenaries BSP rules give no in-battle effect. Use the campaign’s repair rules."]],"notes":"Mercenaries rulebook, pp. 9–10."},
 {"id":"reference-bsp-abilities-6","name":"Emplacements and objectives","kind":"BSP Abilities","printOnly":true,"abilities":[["ISC(X) · Infrastructure sustainment (Homebrew)","An operational support facility provides X net ISC. Its own upkeep is already included. Capacity buys nothing on its own."],["Power Independent (Homebrew)","Uses logistical sustainment. Loss of support does not cause a linked Destroy Check or disable it immediately."],["Immobile","Cannot leave its hex or change facing. Attacks against it apply −4 to the target number."],["AD(L) / AD(H) · Aerospace Defense (Homebrew)","Once per turn, attempt to intercept an incoming offensive aerospace Strike. Use the Light Air Cover table for AD(L) or the Heavy Air Cover table for AD(H). The asset is not expended by the attempt."]],"notes":"Mercenaries rulebook, p. 9."}
];
const homebrewVtols=[
 {"name":"Ferret","id":"asset-ferret","kind":"VTOL","role":"Scout","homebrew":true,"costs":[9,10],"mp":"15v","tmm":"5","range":"1/2/3","skill":"6/5","dv":"2","dc":"3","th":"3","specials":"AI, No Turret"},
 {"name":"Karnov Transport","id":"asset-karnov-transport","kind":"VTOL","role":"Transport","homebrew":true,"costs":[12],"mp":"11v","tmm":"5","range":"—","skill":"—","dv":"—","dc":"5","th":"5","specials":"APC2, No Turret"},
 {"name":"Marten","id":"asset-marten","kind":"VTOL","role":"Scout","homebrew":true,"costs":[13,15],"mp":"13v","tmm":"5","range":"3/6/9","skill":"6/5","dv":"3","dc":"4","th":"5","specials":"No Turret"},
 {"name":"Karnov Upgrade","id":"asset-karnov-upgrade","kind":"VTOL","role":"Transport","homebrew":true,"costs":[16,18],"mp":"10v","tmm":"5","range":"1/2/3","skill":"6/5","dv":"2×2","dc":"6","th":"5","specials":"APC2, AI"},
 {"name":"Karnov UR (Gunship)","id":"asset-karnov-gunship","kind":"VTOL","role":"Striker","homebrew":true,"costs":[14,16],"mp":"11v","tmm":"5","range":"1/2/3","skill":"6/5","dv":"2×4","dc":"5","th":"5","specials":"AI, No Turret, Spotter"},
 {"name":"Sprint","id":"asset-sprint","kind":"VTOL","role":"Scout","homebrew":true,"costs":[18],"mp":"13v","tmm":"5","range":"—","skill":"6*","dv":"—","dc":"4","th":"5","specials":"PRB, TAG, No Turret"},
 {"name":"Ripper","id":"asset-ripper","kind":"VTOL","role":"Transport","homebrew":true,"costs":[18,21],"mp":"12v","tmm":"5","range":"3/6/9","skill":"6/5","dv":"5×2","dc":"5","th":"5","specials":"APC1*, No Turret"},
 {"name":"Cobra","id":"asset-cobra","kind":"VTOL","role":"Transport","homebrew":true,"costs":[21,24],"mp":"8v","tmm":"4","range":"3/6/9","skill":"6/5","dv":"5","dc":"6","th":"5","specials":"APC3, AMS, No Turret"},
 {"name":"Hawk Moth","id":"asset-hawk-moth","kind":"VTOL","role":"Sniper","homebrew":true,"costs":[22,25],"mp":"8v","tmm":"4","range":"8/16/24","skill":"6/5","dv":"8","dc":"5","th":"5","specials":"No Turret"},
 {"name":"Karnov AC","id":"asset-karnov-ac","kind":"VTOL","role":"Striker","homebrew":true,"costs":[26,30],"mp":"12v","tmm":"5","range":"3/6/9","skill":"6/5","dv":"20","dc":"6","th":"5","specials":"No Turret"},
 {"name":"Cavalry","id":"asset-cavalry","kind":"VTOL","role":"Striker","homebrew":true,"costs":[27,31],"mp":"10v","tmm":"5","range":"3/6/9","skill":"6/5","dv":"8×2","dc":"7","th":"5","specials":"CS, No Turret"},
 {"name":"Yellow Jacket","id":"asset-yellow-jacket","kind":"VTOL","role":"Sniper","homebrew":true,"costs":[29,33],"mp":"6v","tmm":"3","range":"7/14/21","skill":"6/5","dv":"15","dc":"7","th":"5","specials":"No Turret"},
 {"name":"Mantis","id":"asset-mantis","kind":"VTOL","role":"Skirmisher","homebrew":true,"costs":[32,37],"mp":"11v","tmm":"5","range":"2/4/6","skill":"6/5","dv":"3×5","dc":"6","th":"5","specials":"ECM6, PRB, No Turret"},
 {"name":"Karnov BA Transport","id":"asset-karnov-ba-transport","kind":"VTOL","role":"Transport","homebrew":true,"costs":[32,37],"mp":"11v","tmm":"5","range":"4/8/12","skill":"6/5","dv":"5×2","dc":"6","th":"5","specials":"APC2*, ECM6, No Turret"},
 {"name":"Karnov Artillery","id":"asset-karnov-artillery","kind":"VTOL","role":"Missile Boat","homebrew":true,"costs":[45],"mp":"12v","tmm":"5","range":"—","skill":"8","dv":"Artillery","dc":"6","th":"5","specials":"Artillery (TH), No Turret"}
];
const targetBridges=[
 {"id":"objective-bridge-light","name":"Objective: Bridge (Light)","kind":"Target Bridges","homebrew":true,"printOnly":true,"scenarioBsp":[8,10],"structure":20,"th":5,"dc":8,"construction":"Wood or light steel","mp":"0","tmm":"0","specials":"Immobile","notes":"Common on secondary routes."},
 {"id":"objective-bridge-standard","name":"Objective: Bridge (Standard)","kind":"Target Bridges","homebrew":true,"printOnly":true,"scenarioBsp":[13,16],"structure":30,"th":8,"dc":10,"construction":"Reinforced concrete or steel","mp":"0","tmm":"0","specials":"Immobile","notes":"Common military and commercial crossing."},
 {"id":"objective-bridge-heavy","name":"Objective: Bridge (Heavy)","kind":"Target Bridges","homebrew":true,"printOnly":true,"scenarioBsp":[18,22],"structure":40,"th":10,"dc":12,"construction":"Armor-reinforced heavy construction","mp":"0","tmm":"0","specials":"Immobile","notes":"Designed for heavy traffic and military logistics."},
 {"id":"objective-bridge-hardened","name":"Objective: Bridge (Hardened)","kind":"Target Bridges","homebrew":true,"printOnly":true,"scenarioBsp":[24,28],"structure":50,"th":12,"dc":12,"construction":"Reinforced, blast-resistant construction","mp":"0","tmm":"0","specials":"Immobile","notes":"Protected approaches may include emplaced defenses, as specified in the briefing."}
];
const targetInstallations=[
 {"id":"objective-light-ecm-station","name":"Objective: Light ECM Station","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":7,"th":5,"radius":3,"specials":"Immobile, ECM3","notes":"Guardian ECM disrupts susceptible hostile electronics and active probes under Classic rules. Ordinary weapon attacks receive no general modifier. Operates until disabled or destroyed."},
 {"id":"objective-ecm-installation","name":"Objective: ECM Installation","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":9,"th":8,"radius":6,"specials":"Immobile, ECM6","notes":"Guardian ECM disrupts susceptible hostile electronics and active probes under Classic rules. Ordinary weapon attacks receive no general modifier. Operates until disabled or destroyed.","missionFunction":"Disable electronic warfare coverage"},
 {"id":"objective-hardened-ecm-installation","name":"Objective: Hardened ECM Installation","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":12,"th":12,"radius":6,"specials":"Immobile, ECM6","notes":"Guardian ECM disrupts susceptible hostile electronics and active probes under Classic rules. Ordinary weapon attacks receive no general modifier. Operates until disabled or destroyed."},
 {"id":"objective-extended-range-ecm-installation","name":"Objective: Extended Range ECM Installation","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":12,"th":12,"radius":9,"specials":"Immobile, ECM9*","notes":"Guardian ECM disrupts susceptible hostile electronics and active probes under Classic rules. Ordinary weapon attacks receive no general modifier. Operates until disabled or destroyed. * Custom range."},
 {"id":"objective-radar-installation","name":"Objective: Radar Installation","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":8,"th":5,"radius":4,"specials":"Immobile, PRB4, Spotter","notes":"Scenario rule. A stationary Beagle Active Probe detects eligible hidden units and scans hidden objectives within 4 hexes. Hostile ECM can suppress it. It can spot for indirect fire when eligible. Operates until disabled or destroyed.","missionFunction":"Disable early warning"},
 {"id":"objective-hardened-radar-installation","name":"Objective: Hardened Radar Installation","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":11,"th":8,"radius":4,"specials":"Immobile, PRB4, Spotter","notes":"Scenario rule. A stationary Beagle Active Probe detects eligible hidden units and scans hidden objectives within 4 hexes. Hostile ECM can suppress it. It can spot for indirect fire when eligible. Operates until disabled or destroyed.","missionFunction":"Disable protected surveillance"},
 {"id":"objective-advanced-radar-installation","name":"Objective: Advanced Radar Installation","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":10,"th":8,"radius":5,"specials":"Immobile, PRB5*, Spotter","notes":"Scenario rule. A stationary Beagle Active Probe detects eligible hidden units and scans hidden objectives within 5 hexes. Hostile ECM can suppress it. It can spot for indirect fire when eligible. Operates until disabled or destroyed. * Custom range."},
 {"id":"objective-strategic-radar-installation","name":"Objective: Strategic Radar Installation","kind":"Target Installations","homebrew":true,"printOnly":true,"mp":"0","tmm":"0","dc":12,"th":12,"radius":8,"specials":"Immobile, PRB8*, Spotter","notes":"Scenario rule. A stationary Beagle Active Probe detects eligible hidden units and scans hidden objectives within 8 hexes. Hostile ECM can suppress it. It can spot for indirect fire when eligible. Operates until disabled or destroyed. * Custom range."}
];
const scenarioObjectives=[
 {"id":"objective-turret-power-generator","name":"Objective: Turret Power Generator","kind":"Power and logistics","dc":8,"th":5,"missionFunction":"Cut power to linked defensive turrets","mp":"0","tmm":"0","scenarioBsp":[0],"weapon":"None","specials":"Immobile, Turret Power","notes":"The GM designates linked turrets before deployment. When this generator is disabled or destroyed, those turrets cannot attack or spot, but remain intact. Independent turrets stay operational.","homebrew":true,"printOnly":true},
 {"id":"objective-hardened-turret-power-generator","name":"Objective: Hardened Turret Power Generator","kind":"Power and logistics","dc":11,"th":8,"missionFunction":"Cut power to linked defensive turrets","mp":"0","tmm":"0","scenarioBsp":[0],"weapon":"None","specials":"Immobile, Turret Power","notes":"The GM designates linked turrets before deployment. When this generator is disabled or destroyed, those turrets cannot attack or spot, but remain intact. Independent turrets stay operational.","homebrew":true,"printOnly":true},
 {"id":"objective-communications-tower","name":"Objective: Communications Tower","kind":"Command, communications and surveillance","dc":7,"th":5,"missionFunction":"Disrupt communications","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-military-communications-array","name":"Objective: Military Communications Array","kind":"Command, communications and surveillance","dc":9,"th":8,"missionFunction":"Isolate enemy forces","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-turret-control-center","name":"Objective: Turret Control Center","kind":"Command, communications and surveillance","dc":9,"th":8,"missionFunction":"Disable linked defensive turrets","mp":"0","tmm":"0","specials":"Immobile, Turret Control","homebrew":true,"printOnly":true,"notes":"Scenario option · While active, the center gives all linked turrets −1 to attack TN, including Veterans. Use their purchased Skill. If disabled or destroyed, linked turrets shut down unless the briefing uses targeting support only, in which case they just lose the −1."},
 {"id":"objective-command-center","name":"Objective: Command Center","kind":"Command, communications and surveillance","dc":10,"th":8,"missionFunction":"Capture or disrupt command","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-hardened-command-center","name":"Objective: Hardened Command Center","kind":"Command, communications and surveillance","dc":12,"th":12,"missionFunction":"Assault strategic headquarters","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-intelligence-archive","name":"Objective: Intelligence Archive","kind":"Command, communications and surveillance","dc":9,"th":8,"missionFunction":"Recover intelligence","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-auxiliary-generator","name":"Objective: Auxiliary Generator","kind":"Power and logistics","dc":7,"th":5,"missionFunction":"Interrupt local power","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-power-substation","name":"Objective: Power Substation","kind":"Power and logistics","dc":8,"th":5,"missionFunction":"Interrupt regional power","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-fusion-power-plant","name":"Objective: Fusion Power Plant","kind":"Power and logistics","dc":11,"th":10,"missionFunction":"Capture or disable primary power","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-hardened-power-plant","name":"Objective: Hardened Power Plant","kind":"Power and logistics","dc":12,"th":15,"missionFunction":"Disable protected power supply","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-fuel-depot","name":"Objective: Fuel Depot","kind":"Power and logistics","dc":8,"th":5,"missionFunction":"Capture or destroy fuel","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-ammunition-depot","name":"Objective: Ammunition Depot","kind":"Power and logistics","dc":9,"th":8,"missionFunction":"Capture or destroy ammunition","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-hardened-ammunition-vault","name":"Objective: Hardened Ammunition Vault","kind":"Power and logistics","dc":12,"th":12,"missionFunction":"Recover military supplies","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-supply-warehouse","name":"Objective: Supply Warehouse","kind":"Power and logistics","dc":8,"th":5,"missionFunction":"Capture supplies","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-vehicle-repair-facility","name":"Objective: Vehicle Repair Facility","kind":"Power and logistics","dc":9,"th":8,"missionFunction":"Capture maintenance infrastructure","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-battlemech-repair-facility","name":"Objective: BattleMech Repair Facility","kind":"Power and logistics","dc":11,"th":10,"missionFunction":"Capture strategic repair infrastructure","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-vtol-landing-pad","name":"Objective: VTOL Landing Pad","kind":"Transportation and infrastructure","dc":8,"th":5,"missionFunction":"Secure extraction zone","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-dropship-landing-pad","name":"Objective: DropShip Landing Pad","kind":"Transportation and infrastructure","dc":11,"th":10,"missionFunction":"Secure landing zone","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-airfield-control-tower","name":"Objective: Airfield Control Tower","kind":"Transportation and infrastructure","dc":8,"th":5,"missionFunction":"Capture airfield","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-spaceport-terminal","name":"Objective: Spaceport Terminal","kind":"Transportation and infrastructure","dc":10,"th":8,"missionFunction":"Control transportation hub","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-railway-station","name":"Objective: Railway Station","kind":"Transportation and infrastructure","dc":9,"th":8,"missionFunction":"Intercept or protect transport","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-railway-bridge","name":"Objective: Railway Bridge","kind":"Transportation and infrastructure","dc":10,"th":10,"missionFunction":"Sever supply route","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-tunnel-entrance","name":"Objective: Tunnel Entrance","kind":"Transportation and infrastructure","dc":9,"th":8,"missionFunction":"Control underground access","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-hardened-tunnel-entrance","name":"Objective: Hardened Tunnel Entrance","kind":"Transportation and infrastructure","dc":12,"th":15,"missionFunction":"Deny fortified access","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-military-gate","name":"Objective: Military Gate","kind":"Transportation and infrastructure","dc":10,"th":10,"missionFunction":"Breach installation perimeter","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-hydroelectric-dam","name":"Objective: Hydroelectric Dam","kind":"Transportation and infrastructure","dc":12,"th":15,"missionFunction":"Capture strategic infrastructure","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-research-laboratory","name":"Objective: Research Laboratory","kind":"Recovery and extraction","dc":9,"th":8,"missionFunction":"Recover technology","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-hardened-research-laboratory","name":"Objective: Hardened Research Laboratory","kind":"Recovery and extraction","dc":12,"th":12,"missionFunction":"Recover protected technology","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-prison-compound","name":"Objective: Prison Compound","kind":"Recovery and extraction","dc":9,"th":8,"missionFunction":"Rescue prisoners","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-detention-bunker","name":"Objective: Detention Bunker","kind":"Recovery and extraction","dc":11,"th":10,"missionFunction":"Extract protected prisoners","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-secure-vault","name":"Objective: Secure Vault","kind":"Recovery and extraction","dc":11,"th":12,"missionFunction":"Recover valuable equipment","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-star-league-cache","name":"Objective: Star League Cache","kind":"Recovery and extraction","dc":12,"th":15,"missionFunction":"Recover lost technology","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-field-hospital","name":"Objective: Field Hospital","kind":"Recovery and extraction","dc":7,"th":5,"missionFunction":"Protect or evacuate personnel","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-emergency-shelter","name":"Objective: Emergency Shelter","kind":"Recovery and extraction","dc":9,"th":8,"missionFunction":"Rescue civilians","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-cargo-container","name":"Objective: Cargo Container","kind":"Recovery and extraction","dc":6,"th":3,"missionFunction":"Recover designated cargo","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-escape-pod","name":"Objective: Escape Pod","kind":"Recovery and extraction","dc":6,"th":3,"missionFunction":"Rescue downed pilot","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-downed-battlemech","name":"Objective: Downed BattleMech","kind":"Recovery and extraction","dc":10,"th":8,"missionFunction":"Secure salvage","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-downed-dropship","name":"Objective: Downed DropShip","kind":"Recovery and extraction","dc":12,"th":15,"missionFunction":"Recover cargo or personnel","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-surface-mine","name":"Objective: Surface Mine","kind":"Industrial and resource extraction","dc":8,"th":5,"missionFunction":"Secure resource production","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-mining-headframe","name":"Objective: Mining Headframe","kind":"Industrial and resource extraction","dc":8,"th":8,"missionFunction":"Control underground mining","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-ore-processing-plant","name":"Objective: Ore Processing Plant","kind":"Industrial and resource extraction","dc":10,"th":8,"missionFunction":"Disrupt industrial production","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-industrial-refinery","name":"Objective: Industrial Refinery","kind":"Industrial and resource extraction","dc":10,"th":8,"missionFunction":"Capture or destroy production","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-water-treatment-plant","name":"Objective: Water Treatment Plant","kind":"Industrial and resource extraction","dc":9,"th":8,"missionFunction":"Protect civilian infrastructure","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-water-reservoir","name":"Objective: Water Reservoir","kind":"Industrial and resource extraction","dc":9,"th":8,"missionFunction":"Secure planetary resources","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-automated-factory","name":"Objective: Automated Factory","kind":"Industrial and resource extraction","dc":11,"th":10,"missionFunction":"Capture manufacturing capability","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true},
 {"id":"objective-battlemech-factory","name":"Objective: BattleMech Factory","kind":"Industrial and resource extraction","dc":12,"th":15,"missionFunction":"Capture strategic manufacturing","mp":"0","tmm":"0","specials":"Immobile","homebrew":true,"printOnly":true}
];
const antiAircraftAssets=[
 {"id":"asset-primitive-twin-aa-cannon","name":"Primitive Twin AA Cannon","kind":"Emplacement","costs":[7,8],"mp":"0","tmm":"0","range":"4/8/12","skill":"7/6","dv":"3×2","dc":7,"th":5,"specials":"AA, AI(M), Immobile, Primitive Cannon, Spotter","homebrew":true},
 {"id":"asset-light-aa-gun-emplacement","name":"Light AA Gun Emplacement","kind":"Emplacement","costs":[10,12],"mp":"0","tmm":"0","range":"4/8/12","skill":"5/4","dv":"5×2","dc":8,"th":5,"specials":"AA, AI(M), Immobile, Spotter","homebrew":true},
 {"id":"asset-primitive-heavy-aa-battery","name":"Primitive Heavy AA Battery","kind":"Emplacement","costs":[12,14],"mp":"0","tmm":"0","range":"6/12/18","skill":"7/6","dv":"5×4","dc":8,"th":5,"specials":"AA, AI(M), Immobile, Primitive Cannon, Spotter","homebrew":true},
 {"id":"asset-heavy-aa-gun-emplacement","name":"Heavy AA Gun Emplacement","kind":"Emplacement","costs":[17,20],"mp":"0","tmm":"0","range":"8/16/24","skill":"5/4","dv":"5×3","dc":10,"th":8,"specials":"AA, AI(M), Immobile, Spotter","homebrew":true},
 {"id":"asset-mobile-aa-gun","name":"Mobile AA Gun","kind":"Tracked","costs":[18,21],"mp":"5t","tmm":"2","range":"6/12/18","skill":"6/5","dv":"5×3","dc":8,"th":5,"specials":"AA, AI(M)","homebrew":true},
 {"id":"asset-aa-missile-emplacement","name":"AA Missile Emplacement","kind":"Emplacement","costs":[20,23],"mp":"0","tmm":"0","range":"7/14/21","skill":"5/4","dv":"5×4","dc":10,"th":8,"specials":"AA, CS, Immobile, Spotter","homebrew":true},
 {"id":"asset-mobile-aa-missile-carrier","name":"Mobile AA Missile Carrier","kind":"Tracked","costs":[24,28],"mp":"4t","tmm":"1","range":"7/14/21","skill":"6/5","dv":"5×4","dc":8,"th":5,"specials":"AA, CS","homebrew":true}
];
const aerospaceDefenseAssets=[
 {"id":"asset-light-aerospace-defense","name":"Light Aerospace Defense","kind":"Aerospace","costs":[12],"mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":9,"th":5,"specials":"Immobile, AD(L)","interception":"strike-light-air-cover","homebrew":true,"notes":"Once per turn, use the Light Air Cover table to attempt one interception of an incoming offensive aerospace Strike. The asset remains available after the attempt. TNs are for light attacks, heavy air strikes, and heavy bombing or strafing, in that order."},
 {"id":"asset-heavy-aerospace-defense","name":"Heavy Aerospace Defense","kind":"Aerospace","costs":[19],"mp":"0","tmm":"0","range":"—","skill":"—","dv":"—","dc":10,"th":8,"specials":"Immobile, AD(H)","interception":"strike-heavy-air-cover","homebrew":true,"notes":"Once per turn, use the Heavy Air Cover table to attempt one interception of an incoming offensive aerospace Strike. The asset remains available after the attempt. TNs are for light attacks, heavy air strikes, and heavy bombing or strafing, in that order."}
];
const catalog=[...Infrastructure.facilities,Infrastructure.permanentCard,...FieldEngineering.cards,...aerospaceDefenseAssets,...antiAircraftAssets,...targetBuildings,...targetBridges,...targetInstallations,...scenarioObjectives,...abilityReferences,...homebrewVtols,{"name":"Elemental","kind":"Battle Armor","mp":"3j","tmm":"2","range":"1/2/3","skill":"5/4","dv":"6×2","dc":"9","th":"5","specials":"Mechanized, Nimble, Spotter, Swarm","id":"asset-elemental","costs":[17,20]},{"name":"Elemental III","kind":"Battle Armor","mp":"3j","tmm":"3","range":"3/6/9","skill":"5/4","dv":"6×2","dc":"9","th":"5","specials":"Mechanized, Nimble, Spotter, Swarm","id":"asset-elemental-iii","costs":[26,30]},{"name":"Inner Sphere","kind":"Battle Armor","mp":"3j","tmm":"2","range":"1/2/3","skill":"6/5","dv":"5×2","dc":"8","th":"5","specials":"Mechanized, Nimble, Spotter, Swarm","id":"asset-inner-sphere","costs":[13,15]},{"name":"Foot","kind":"Infantry","mp":"1f","tmm":"0","range":"1/2/3","skill":"6/5","dv":"5×2","dc":"8","th":"1","specials":"Nimble, Spotter, Swarm","id":"asset-foot","costs":[7,8]},{"name":"Jump","kind":"Infantry","mp":"3j","tmm":"2","range":"1/2/3","skill":"6/5","dv":"5×2","dc":"8","th":"1","specials":"Nimble, Spotter, Swarm","id":"asset-jump","costs":[12,14]},{"name":"Mechanized/Motorized","kind":"Infantry","mp":"4t","tmm":"1","range":"1/2/3","skill":"6/5","dv":"5×2","dc":"8","th":"1","specials":"Nimble, Spotter, Swarm","id":"asset-mechanized-motorized","costs":[12,14]},{"name":"MG Nest","kind":"Emplacement","mp":"0","tmm":"0","range":"2/4/6","skill":"5/4","dv":"4","dc":"9","th":"5","specials":"Immobile, No Turret, Spotter, AI","id":"asset-mg-nest","costs":[8,9]},{"name":"Light Emplacement","kind":"Emplacement","mp":"0","tmm":"0","range":"7/14/21","skill":"5/4","dv":"10","dc":"10","th":"8","specials":"Immobile, No Turret, Spotter","id":"asset-light-emplacement","costs":[13,15]},{"name":"Medium Emplacement","kind":"Emplacement","mp":"0","tmm":"0","range":"5/10/15","skill":"5/4","dv":"12","dc":"10","th":"8","specials":"Immobile, No Turret, Spotter","id":"asset-medium-emplacement","costs":[13,15]},{"name":"Heavy Emplacement","kind":"Emplacement","mp":"0","tmm":"0","range":"3/6/9","skill":"5/4","dv":"15","dc":"10","th":"8","specials":"Immobile, No Turret, Spotter","id":"asset-heavy-emplacement","costs":[13,15]},{"name":"Behemoth","kind":"Tracked","mp":"2","tmm":"0","range":"5/10/15","skill":"6/5","dv":"10×3","dc":"10","th":"8","specials":"CS, IF3","id":"asset-behemoth","costs":[32,37],"role":"Juggernaut","roleStatus":"verified"},{"name":"Behemoth – Davion","kind":"Tracked","mp":"2","tmm":"0","range":"7/14/21","skill":"6/5","dv":"15×2","dc":"10","th":"8","specials":"—","id":"asset-behemoth-davion","costs":[34,39],"role":"Sniper","roleStatus":"provisional"},{"name":"Behemoth – Kurita","kind":"Tracked","mp":"2","tmm":"0","range":"6/12/18","skill":"6/5","dv":"10×3","dc":"10","th":"8","specials":"IF1","id":"asset-behemoth-kurita","costs":[33,38],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Behemoth – Kurita Upgrade","kind":"Tracked","mp":"2","tmm":"0","range":"6/12/18","skill":"6/5","dv":"10×4","dc":"10","th":"8","specials":"CS","id":"asset-behemoth-kurita-upgrade","costs":[40,46],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Demolisher","kind":"Tracked","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"20×2","dc":"9","th":"8","specials":"—","id":"asset-demolisher","costs":[33,38],"role":"Juggernaut","roleStatus":"verified"},{"name":"Demolisher – Cell","kind":"Tracked","mp":"4","tmm":"1","range":"3/6/9","skill":"6/5","dv":"20×3","dc":"10","th":"8","specials":"—","id":"asset-demolisher-cell","costs":[46,53],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Demolisher – Clan","kind":"Tracked","mp":"3","tmm":"1","range":"4/8/12","skill":"6/5","dv":"9×4","dc":"10","th":"8","specials":"CS","id":"asset-demolisher-clan","costs":[37,43],"role":"Juggernaut","roleStatus":"verified"},{"name":"Demolisher – Gauss","kind":"Tracked","mp":"3","tmm":"1","range":"7/14/21","skill":"6/5","dv":"15×2","dc":"9","th":"8","specials":"—","id":"asset-demolisher-gauss","costs":[36,42],"role":"Sniper","roleStatus":"provisional"},{"name":"Eurus – Prime","kind":"Tracked","mp":"5","tmm":"2","range":"7/14/21","skill":"5/4","dv":"12×2","dc":"11","th":"5","specials":"AMS","id":"asset-eurus-prime","costs":[44,51],"role":"Sniper","roleStatus":"provisional"},{"name":"Eurus – A","kind":"Tracked","mp":"6","tmm":"2","range":"4/8/12","skill":"4/3","dv":"20×2","dc":"11","th":"5","specials":"TC","id":"asset-eurus-a","costs":[57,66],"role":"Skirmisher","roleStatus":"verified"},{"name":"Manticore","kind":"Tracked","mp":"4","tmm":"1","range":"6/12/18","skill":"6/5","dv":"11","dc":"10","th":"5","specials":"IF1","id":"asset-manticore","costs":[21,24],"role":"Brawler","roleStatus":"verified"},{"name":"Manticore – C3S","kind":"Tracked","mp":"4","tmm":"1","range":"6/12/18","skill":"6/5","dv":"10×2","dc":"10","th":"5","specials":"IF1","id":"asset-manticore-c3s","costs":[28,32],"role":"Brawler","roleStatus":"provisional"},{"name":"Manticore – HPPC","kind":"Tracked","mp":"4","tmm":"1","range":"6/12/18","skill":"5/4","dv":"15","dc":"10","th":"5","specials":"AMS, IF1, TC","id":"asset-manticore-hppc","costs":[28,32],"role":"Sniper","roleStatus":"provisional"},{"name":"Manticore – XL","kind":"Tracked","mp":"4","tmm":"1","range":"7/14/21","skill":"5/4","dv":"11","dc":"10","th":"5","specials":"IF1, TC","id":"asset-manticore-xl","costs":[26,30],"role":"Sniper","roleStatus":"provisional"},{"name":"Ontos","kind":"Tracked","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"9×4","dc":"9","th":"8","specials":"IF1","id":"asset-ontos","costs":[32,37],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Ontos – 3053","kind":"Tracked","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"9×5","dc":"10","th":"8","specials":"IF2","id":"asset-ontos-3053","costs":[39,45],"role":"Juggernaut","roleStatus":"verified"},{"name":"Ontos – Chemical Laser","kind":"Tracked","mp":"3","tmm":"1","range":"5/10/15","skill":"6/5","dv":"8×8","dc":"10","th":"8","specials":"IF1","id":"asset-ontos-chemical-laser","costs":[58,67],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Ontos – Light Gauss","kind":"Tracked","mp":"3","tmm":"1","range":"8/16/24","skill":"6/5","dv":"8×3","dc":"10","th":"8","specials":"—","id":"asset-ontos-light-gauss","costs":[35,41],"role":"Sniper","roleStatus":"verified"},{"name":"Patton","kind":"Tracked","mp":"4","tmm":"1","range":"5/10/15","skill":"6/5","dv":"10","dc":"11","th":"5","specials":"—","id":"asset-patton","costs":[20,23],"role":"Brawler","roleStatus":"provisional"},{"name":"Patton – Taurian","kind":"Tracked","mp":"5","tmm":"2","range":"6/12/18","skill":"6/5","dv":"11","dc":"11","th":"5","specials":"—","id":"asset-patton-taurian","costs":[24,28],"role":"Skirmisher","roleStatus":"provisional"},{"name":"Patton – Ultra","kind":"Tracked","mp":"4","tmm":"1","range":"6/12/18","skill":"6/5","dv":"10×2","dc":"11","th":"5","specials":"—","id":"asset-patton-ultra","costs":[29,34],"role":"Brawler","roleStatus":"provisional"},{"name":"Patton – XL","kind":"Tracked","mp":"4","tmm":"1","range":"6/12/18","skill":"5/4","dv":"10×2","dc":"11","th":"5","specials":"TC","id":"asset-patton-xl","costs":[34,39],"role":"Brawler","roleStatus":"provisional"},{"name":"Schrek – AC","kind":"Tracked","mp":"3","tmm":"1","range":"6/12/18","skill":"6/5","dv":"5×3","dc":"9","th":"8","specials":"—","id":"asset-schrek-ac","costs":[23,27],"role":"Sniper","roleStatus":"verified"},{"name":"Schrek – Gauss","kind":"Tracked","mp":"3","tmm":"2","range":"8/16/24","skill":"6/5","dv":"8×3","dc":"9","th":"8","specials":"ECM6","id":"asset-schrek-gauss","costs":[43,50],"role":"Sniper","roleStatus":"provisional"},{"name":"Schrek – PPC","kind":"Tracked","mp":"3","tmm":"1","range":"6/12/18","skill":"6/5","dv":"10×3","dc":"8","th":"8","specials":"—","id":"asset-schrek-ppc","costs":[31,36],"role":"Sniper","roleStatus":"provisional"},{"name":"Schrek – PPC XL","kind":"Tracked","mp":"4","tmm":"1","range":"6/12/18","skill":"6/5","dv":"10×3","dc":"9","th":"8","specials":"—","id":"asset-schrek-ppc-xl","costs":[34,39],"role":"Sniper","roleStatus":"provisional"},{"name":"Sturmfeur","kind":"Tracked","mp":"3","tmm":"1","range":"7/14/21","skill":"6/5","dv":"8×3","dc":"12","th":"8","specials":"IF5","id":"asset-sturmfeur","costs":[37,43],"role":"Missile Boat","roleStatus":"verified"},{"name":"Sturmfeur – Assault","kind":"Tracked","mp":"3","tmm":"1","range":"6/12/18","skill":"6/5","dv":"22","dc":"12","th":"8","specials":"ECM6, IF5","id":"asset-sturmfeur-assault","costs":[40,46],"role":"Missile Boat","roleStatus":"provisional"},{"name":"Sturmfeur – Cell","kind":"Tracked","mp":"4","tmm":"1","range":"7/14/21","skill":"6/5","dv":"9×3","dc":"12","th":"8","specials":"IF6","id":"asset-sturmfeur-cell","costs":[40,46],"role":"Missile Boat","roleStatus":"provisional"},{"name":"Sturmfeur – SRM","kind":"Tracked","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"8×4","dc":"12","th":"8","specials":"CS, IF2","id":"asset-sturmfeur-srm","costs":[35,41],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Von Luckner – K65N","kind":"Tracked","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"30","dc":"10","th":"8","specials":"CS, IF1","id":"asset-von-luckner-k65n","costs":[31,36],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Von Luckner – K70","kind":"Tracked","mp":"3","tmm":"1","range":"6/12/18","skill":"6/5","dv":"11×2","dc":"10","th":"8","specials":"IF1","id":"asset-von-luckner-k70","costs":[30,35],"role":"Sniper","roleStatus":"provisional"},{"name":"Von Luckner – K75N","kind":"Tracked","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"20×2","dc":"10","th":"8","specials":"—","id":"asset-von-luckner-k75n","costs":[35,41],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Von Luckner – K85N","kind":"Tracked","mp":"3","tmm":"1","range":"4/8/12","skill":"6/5","dv":"8×4","dc":"12","th":"8","specials":"CS","id":"asset-von-luckner-k85n","costs":[37,43],"role":"Juggernaut","roleStatus":"provisional"},{"name":"Bulldog","kind":"Tracked","mp":"4","tmm":"1","range":"5/10/15","skill":"6/5","dv":"9","dc":"8","th":"5","specials":"—","id":"asset-bulldog","costs":[16,19],"role":"Brawler","roleStatus":"provisional"},{"name":"Bulldog – Chemical","kind":"Tracked","mp":"5","tmm":"2","range":"5/10/15","skill":"6/5","dv":"9","dc":"10","th":"5","specials":"—","id":"asset-bulldog-chemical","costs":[21,24],"role":"Skirmisher","roleStatus":"provisional"},{"name":"Bulldog – ERLL","kind":"Tracked","mp":"4","tmm":"1","range":"7/14/21","skill":"6/5","dv":"9","dc":"10","th":"5","specials":"—","id":"asset-bulldog-erll","costs":[20,23],"role":"Sniper","roleStatus":"provisional"},{"name":"Bulldog – Plasma","kind":"Tracked","mp":"4","tmm":"1","range":"5/10/15","skill":"6/5","dv":"11","dc":"10","th":"5","specials":"AI","id":"asset-bulldog-plasma","costs":[18,21],"role":"Brawler","roleStatus":"provisional"},{"name":"Enyo","kind":"Tracked","mp":"6","tmm":"2","range":"4/8/12","skill":"5/4","dv":"9×5","dc":"9","th":"5","specials":"CS","id":"asset-enyo","costs":[49,57],"role":"Skirmisher","roleStatus":"verified"},{"name":"Enyo – ER Pulse","kind":"Tracked","mp":"5","tmm":"2","range":"4/8/12","skill":"5/4","dv":"7×4","dc":"10","th":"5","specials":"CS","id":"asset-enyo-er-pulse","costs":[39,45],"role":"Skirmisher","roleStatus":"verified"},{"name":"Galleon – GAL-100","kind":"Tracked","mp":"6","tmm":"2","range":"3/6/9","skill":"6/5","dv":"5","dc":"7","th":"5","specials":"—","id":"asset-galleon-gal-100","costs":[13,15],"role":"Scout","roleStatus":"provisional"},{"name":"Vedette","kind":"Tracked","mp":"5","tmm":"2","range":"6/12/18","skill":"6/5","dv":"5","dc":"8","th":"5","specials":"—","id":"asset-vedette","costs":[16,19],"role":"Brawler","roleStatus":"verified"},{"name":"Vedette – Armor","kind":"Tracked","mp":"5","tmm":"2","range":"6/12/18","skill":"6/5","dv":"11","dc":"9","th":"5","specials":"—","id":"asset-vedette-armor","costs":[22,26],"role":"Brawler","roleStatus":"provisional"},{"name":"Vedette – Cell","kind":"Tracked","mp":"5","tmm":"2","range":"6/12/18","skill":"6/5","dv":"10","dc":"8","th":"5","specials":"AMS","id":"asset-vedette-cell","costs":[20,23],"role":"Brawler","roleStatus":"provisional"},{"name":"Vedette – Ultra","kind":"Tracked","mp":"5","tmm":"2","range":"6/12/18","skill":"6/5","dv":"8","dc":"8","th":"5","specials":"—","id":"asset-vedette-ultra","costs":[18,21],"role":"Brawler","roleStatus":"provisional"},{"name":"LRM Carrier","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"7/14/21","skill":"6/5","dv":"9×3","dc":"7","th":"5","specials":"IF7, No Turret","id":"asset-lrm-carrier","costs":[28,32],"role":"Missile Boat","roleStatus":"verified"},{"name":"LRM Carrier – 3055","kind":"Missile & artillery carrier","mp":"2","tmm":"0","range":"7/14/21","skill":"6/5","dv":"10×3","dc":"7","th":"5","specials":"IF9, No Turret","id":"asset-lrm-carrier-3055","costs":[27,32],"role":"Missile Boat","roleStatus":"provisional"},{"name":"LRM Carrier – Clan","kind":"Missile & artillery carrier","mp":"4","tmm":"1","range":"7/14/21","skill":"6/5","dv":"9×3","dc":"8","th":"5","specials":"IF7, No Turret","id":"asset-lrm-carrier-clan","costs":[31,36],"role":"Missile Boat","roleStatus":"verified"},{"name":"Arrow IV Carrier","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"—","skill":"6/—","dv":"—","dc":"7","th":"5","specials":"Arrow2","id":"asset-arrow-iv-carrier","costs":[58],"role":"Missile Boat","roleStatus":"provisional"},{"name":"Mobile Long Tom","kind":"Missile & artillery carrier","mp":"2","tmm":"0","range":"—","skill":"8/—","dv":"—","dc":"7","th":"5","specials":"Artillery LT, No Turret","id":"asset-mobile-long-tom","costs":[66],"role":"Missile Boat","roleStatus":"verified"},{"name":"Mobile Long Tom – 25F","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"—","skill":"8/—","dv":"—","dc":"7","th":"5","specials":"Artillery LT, No Turret","id":"asset-mobile-long-tom-25f","costs":[70],"role":"Missile Boat","roleStatus":"verified"},{"name":"Pike","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"8/16/24","skill":"6/5","dv":"6","dc":"9","th":"5","specials":"—","id":"asset-pike","costs":[17,20],"role":"Sniper","roleStatus":"verified"},{"name":"Pike – Clan","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"9/18/27","skill":"6/5","dv":"5×3","dc":"10","th":"5","specials":"—","id":"asset-pike-clan","costs":[27,31],"role":"Sniper","roleStatus":"verified"},{"name":"Pike – LB-X","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"7/14/21","skill":"6/5","dv":"5×3","dc":"10","th":"5","specials":"—","id":"asset-pike-lb-x","costs":[25,29],"role":"Sniper","roleStatus":"provisional"},{"name":"Pike – Missile","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"7/14/21","skill":"6/5","dv":"5×5","dc":"9","th":"5","specials":"IF5","id":"asset-pike-missile","costs":[32,37],"role":"Missile Boat","roleStatus":"provisional"},{"name":"SRM Carrier","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"10×5","dc":"7","th":"5","specials":"CS, No Turret","id":"asset-srm-carrier","costs":[31,36],"role":"Ambusher","roleStatus":"verified"},{"name":"SRM Carrier – 3054","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"10×5","dc":"7","th":"5","specials":"CS, No Turret","id":"asset-srm-carrier-3054","costs":[31,36],"role":"Ambusher","roleStatus":"verified"},{"name":"SRM Carrier – C3","kind":"Missile & artillery carrier","mp":"3","tmm":"1","range":"3/6/9","skill":"6/5","dv":"10×5","dc":"7","th":"5","specials":"CS, ECM6, No Turret","id":"asset-srm-carrier-c3","costs":[37,43],"role":"Ambusher","roleStatus":"verified"},{"name":"SRM Carrier – Clan","kind":"Missile & artillery carrier","mp":"4","tmm":"1","range":"3/6/9","skill":"6/5","dv":"10×5","dc":"8","th":"5","specials":"CS, No Turret","id":"asset-srm-carrier-clan","costs":[34,39],"role":"Ambusher","roleStatus":"provisional"},{"name":"Condor","kind":"Hover","mp":"8","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5×3","dc":"7","th":"5","specials":"—","id":"asset-condor","costs":[20,23],"role":"Striker","roleStatus":"verified"},{"name":"Condor – Laser","kind":"Hover","mp":"8","tmm":"3","range":"4/8/12","skill":"6/5","dv":"7×3","dc":"7","th":"5","specials":"—","id":"asset-condor-laser","costs":[24,28],"role":"Striker","roleStatus":"provisional"},{"name":"Condor – Ultra","kind":"Hover","mp":"9","tmm":"3","range":"5/10/15","skill":"6/5","dv":"10×2","dc":"7","th":"5","specials":"AMS, TAG","id":"asset-condor-ultra","costs":[30,35],"role":"Striker","roleStatus":"provisional"},{"name":"Condor – Upgrade","kind":"Hover","mp":"9","tmm":"3","range":"7/14/21","skill":"6/5","dv":"5×3","dc":"7","th":"5","specials":"IF2","id":"asset-condor-upgrade","costs":[24,28],"role":"Missile Boat","roleStatus":"provisional"},{"name":"Drillson","kind":"Hover","mp":"9","tmm":"3","range":"5/10/15","skill":"6/5","dv":"9","dc":"7","th":"5","specials":"IF1","id":"asset-drillson","costs":[18,21],"role":"Striker","roleStatus":"verified"},{"name":"Drillson – Clan","kind":"Hover","mp":"9","tmm":"3","range":"5/10/15","skill":"6/5","dv":"8×2","dc":"7","th":"5","specials":"IF1","id":"asset-drillson-clan","costs":[22,26],"role":"Striker","roleStatus":"provisional"},{"name":"Drillson – MML","kind":"Hover","mp":"8","tmm":"3","range":"5/10/15","skill":"6/5","dv":"9","dc":"7","th":"5","specials":"CS, IF1","id":"asset-drillson-mml","costs":[19,22],"role":"Striker","roleStatus":"provisional"},{"name":"Drillson – Streak","kind":"Hover","mp":"9","tmm":"3","range":"3/6/9","skill":"6/5","dv":"9×2","dc":"7","th":"5","specials":"CS","id":"asset-drillson-streak","costs":[22,26],"role":"Striker","roleStatus":"provisional"},{"name":"Epona – Prime","kind":"Hover","mp":"9","tmm":"3","range":"4/8/12","skill":"4/3","dv":"9×4","dc":"7","th":"5","specials":"TC","id":"asset-epona-prime","costs":[43,50],"role":"Striker","roleStatus":"verified"},{"name":"Epona – A","kind":"Hover","mp":"9","tmm":"3","range":"5/10/15","skill":"5/4","dv":"7×5","dc":"7","th":"5","specials":"IF5, TAG","id":"asset-epona-a","costs":[46,53],"role":"Missile Boat","roleStatus":"verified"},{"name":"Hephaestus – Prime","kind":"Hover","mp":"8","tmm":"3","range":"4/8/12","skill":"5/4","dv":"7×2","dc":"7","th":"5","specials":"APC2, ECM, PRB, TAG, TC","id":"asset-hephaestus-prime","costs":[38,44],"role":"Scout","roleStatus":"provisional"},{"name":"J. Edgar","kind":"Hover","mp":"11","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5×2","dc":"7","th":"5","specials":"—","id":"asset-j-edgar","costs":[17,20],"role":"Striker","roleStatus":"provisional"},{"name":"J. Edgar – Light PPC","kind":"Hover","mp":"11","tmm":"3","range":"6/12/18","skill":"5/4","dv":"5","dc":"7","th":"5","specials":"TC","id":"asset-j-edgar-light-ppc","costs":[19,22],"role":"Striker","roleStatus":"provisional"},{"name":"J. Edgar – TAG","kind":"Hover","mp":"11","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5×2","dc":"7","th":"5","specials":"PRB, TAG","id":"asset-j-edgar-tag","costs":[23,27],"role":"Scout","roleStatus":"provisional"},{"name":"J. Edgar – X-Pulse","kind":"Hover","mp":"11","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5×2","dc":"7","th":"5","specials":"—","id":"asset-j-edgar-x-pulse","costs":[17,20],"role":"Striker","roleStatus":"provisional"},{"name":"Maxim","kind":"Hover","mp":"8","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5×4","dc":"7","th":"5","specials":"APC1, IF2","id":"asset-maxim","costs":[23,27],"role":"Transport","roleStatus":"campaign"},{"name":"Pegasus","kind":"Hover","mp":"8","tmm":"3","range":"3/6/9","skill":"6/5","dv":"7×3","dc":"7","th":"5","specials":"CS","id":"asset-pegasus","costs":[23,27],"role":"Striker","roleStatus":"provisional"},{"name":"Pegasus – 3058","kind":"Hover","mp":"9","tmm":"3","range":"3/6/9","skill":"6/5","dv":"7×3","dc":"6","th":"5","specials":"CS, PRB, TAG","id":"asset-pegasus-3058","costs":[28,32],"role":"Striker","roleStatus":"verified"},{"name":"Pegasus – C3","kind":"Hover","mp":"9","tmm":"3","range":"3/6/9","skill":"6/5","dv":"7×4","dc":"7","th":"5","specials":"CS","id":"asset-pegasus-c3","costs":[27,31],"role":"Striker","roleStatus":"provisional"},{"name":"Pegasus – Upgrade","kind":"Hover","mp":"11","tmm":"4","range":"3/6/9","skill":"6/5","dv":"7×3","dc":"7","th":"5","specials":"CS, IF1, PRB","id":"asset-pegasus-upgrade","costs":[26,30],"role":"Striker","roleStatus":"provisional"},{"name":"Savannah Master","kind":"Hover","mp":"13","tmm":"4","range":"3/6/9","skill":"6/5","dv":"5","dc":"5","th":"5","specials":"No Turret","id":"asset-savannah-master","costs":[13,15],"role":"Scout","roleStatus":"provisional"},{"name":"Savannah Master – Interdictor","kind":"Hover","mp":"13","tmm":"4","range":"—","skill":"—/—","dv":"—","dc":"5","th":"5","specials":"ECM6","id":"asset-savannah-master-interdictor","costs":[17],"role":"Scout","roleStatus":"verified"},{"name":"Savannah Master – Reflective","kind":"Hover","mp":"13","tmm":"4","range":"4/8/12","skill":"6/5","dv":"5","dc":"5","th":"5","specials":"No Turret, RFA","id":"asset-savannah-master-reflective","costs":[14,16],"role":"Scout","roleStatus":"provisional"},{"name":"Savannah Master – SL","kind":"Hover","mp":"13","tmm":"4","range":"1/2/3","skill":"6/5","dv":"6","dc":"5","th":"5","specials":"No Turret","id":"asset-savannah-master-sl","costs":[13,15],"role":"Scout","roleStatus":"provisional"},{"name":"Hetzer","kind":"Wheeled","mp":"4","tmm":"1","range":"3/6/9","skill":"6/5","dv":"20","dc":"8","th":"5","specials":"No Turret","id":"asset-hetzer","costs":[19,22],"role":"Ambusher","roleStatus":"verified"},{"name":"Hetzer – Cell","kind":"Wheeled","mp":"5","tmm":"2","range":"3/6/9","skill":"6/5","dv":"30","dc":"8","th":"5","specials":"No Turret","id":"asset-hetzer-cell","costs":[26,30],"role":"Ambusher","roleStatus":"provisional"},{"name":"Hetzer – Clan","kind":"Wheeled","mp":"4","tmm":"1","range":"8/16/24","skill":"6/5","dv":"6×3","dc":"8","th":"5","specials":"No Turret","id":"asset-hetzer-clan","costs":[23,27],"role":"Sniper","roleStatus":"provisional"},{"name":"Hetzer – SRM","kind":"Wheeled","mp":"4","tmm":"1","range":"3/6/9","skill":"6/5","dv":"8×5","dc":"8","th":"5","specials":"CS, No Turret","id":"asset-hetzer-srm","costs":[29,34],"role":"Ambusher","roleStatus":"provisional"},{"name":"Skulker","kind":"Wheeled","mp":"7","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5","dc":"7","th":"5","specials":"No Turret","id":"asset-skulker","costs":[14,16],"role":"Scout","roleStatus":"provisional"},{"name":"Skulker – C3M","kind":"Wheeled","mp":"7","tmm":"3","range":"—","skill":"6/5","dv":"—","dc":"7","th":"5","specials":"Commander","id":"asset-skulker-c3m","costs":[28,32],"role":"Transport","roleStatus":"campaign"},{"name":"Skulker – Clan","kind":"Wheeled","mp":"9","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5","dc":"7","th":"5","specials":"ECM3, PRB, No Turret","id":"asset-skulker-clan","costs":[18,21],"role":"Scout","roleStatus":"provisional"},{"name":"Skulker – SRM","kind":"Wheeled","mp":"7","tmm":"3","range":"3/6/9","skill":"6/5","dv":"5","dc":"7","th":"5","specials":"No Turret","id":"asset-skulker-srm","costs":[14,16],"role":"Scout","roleStatus":"provisional"},{"name":"Warrior – H-7","kind":"VTOL","mp":"9","tmm":"4","range":"8/16/24","skill":"6/5","dv":"2","dc":"5","th":"5","specials":"No Turret","id":"asset-warrior-h-7","costs":[12,14],"role":"Scout","roleStatus":"provisional"},{"name":"Warrior – H-7C","kind":"VTOL","mp":"9","tmm":"4","range":"7/14/21","skill":"6/5","dv":"6","dc":"5","th":"5","specials":"IF1, No Turret","id":"asset-warrior-h-7c","costs":[15,17],"role":"Scout","roleStatus":"provisional"},{"name":"Warrior – H-7F","kind":"VTOL","mp":"10","tmm":"5","range":"5/10/15","skill":"6/5","dv":"3","dc":"5","th":"5","specials":"TAG, No Turret","id":"asset-warrior-h-7f","costs":[18,21],"role":"Scout","roleStatus":"provisional"},{"name":"Warrior – H-8","kind":"VTOL","mp":"10","tmm":"5","range":"7/14/21","skill":"6/5","dv":"3","dc":"6","th":"5","specials":"No Turret","id":"asset-warrior-h-8","costs":[14,16],"role":"Scout","roleStatus":"provisional"},{"name":"Coolant Truck – 135-K","kind":"Logistics & command","mp":"4w","tmm":"1","range":"1/2/3","skill":"6/5","dv":"4","dc":"7","th":"5","specials":"—","id":"asset-coolant-truck-135-k","costs":[10,12],"role":"Transport","roleStatus":"campaign"},{"name":"Coolant Truck – Hover","kind":"Logistics & command","mp":"8h","tmm":"3","range":"1/2/3","skill":"6/5","dv":"4","dc":"7","th":"5","specials":"—","id":"asset-coolant-truck-hover","costs":[14,16],"role":"Transport","roleStatus":"campaign"},{"name":"MASH Truck","kind":"Logistics & command","mp":"5w","tmm":"2","range":"1/2/3","skill":"6/5","dv":"6","dc":"7","th":"5","specials":"MASH","id":"asset-mash-truck","costs":[13,15],"role":"Transport","roleStatus":"campaign"},{"name":"MASH Truck – AMS","kind":"Logistics & command","mp":"5w","tmm":"2","range":"—","skill":"6/5","dv":"—","dc":"7","th":"5","specials":"AMS, MASH","id":"asset-mash-truck-ams","costs":[11,13],"role":"Transport","roleStatus":"campaign"},{"name":"Mobile HQ","kind":"Logistics & command","mp":"6w","tmm":"2","range":"3/6/9","skill":"6/5","dv":"5","dc":"7","th":"5","specials":"Commander","id":"asset-mobile-hq","costs":[29,34],"role":"Transport","roleStatus":"campaign"},{"name":"Mobile HQ – Browning","kind":"Logistics & command","mp":"7w","tmm":"3","range":"—","skill":"6/5","dv":"—","dc":"7","th":"5","specials":"AMS, ECM6","id":"asset-mobile-hq-browning","costs":[18,21],"role":"Transport","roleStatus":"campaign"},{"name":"Ordnance Transport – J-27","kind":"Logistics & command","mp":"5t","tmm":"2","range":"1/2/3","skill":"6/5","dv":"2","dc":"5","th":"5","specials":"—","id":"asset-ordnance-transport-j-27","costs":[10,12],"role":"Transport","roleStatus":"campaign"},{"name":"Ordnance Transport – Armor","kind":"Logistics & command","mp":"5t","tmm":"2","range":"1/2/3","skill":"6/5","dv":"2","dc":"5","th":"5","specials":"—","id":"asset-ordnance-transport-armor","costs":[10,12],"role":"Transport","roleStatus":"campaign"},{"name":"Savior Repair Vehicle","kind":"Logistics & command","mp":"4w","tmm":"1","range":"1/2/3","skill":"6/5","dv":"3×1","dc":"7","th":"5","specials":"APC2, MFB","id":"asset-savior-repair-vehicle","costs":[13,15],"role":"Transport","roleStatus":"campaign"},{"name":"Bluff","kind":"Aerospace","costs":[5],"tn":"—","dv":"—","notes":"Decoy support declaration.","uses":1,"strike":true,"bv":100,"id":"strike-bluff"},{"name":"Light Air Strike","kind":"Aerospace","costs":[9],"tn":"5","dv":"5×2","notes":"Direct attack. A miss deals no damage.","uses":1,"strike":true,"bv":180,"id":"strike-light-air-strike"},{"name":"Light Bombing","kind":"Aerospace","costs":[12],"tn":"6","dv":"5×3","notes":"Area effect. A miss scatters.","uses":1,"strike":true,"bv":240,"id":"strike-light-bombing"},{"name":"Heavy Air Strike","kind":"Aerospace","costs":[16],"tn":"6","dv":"5×4","notes":"Direct attack. A miss deals no damage.","uses":1,"strike":true,"bv":320,"id":"strike-heavy-air-strike"},{"name":"Heavy Bombing","kind":"Aerospace","costs":[20],"tn":"7","dv":"5×6","notes":"Area effect. A miss scatters.","uses":1,"strike":true,"bv":400,"id":"strike-heavy-bombing"},{"name":"Strafing","kind":"Aerospace","costs":[22],"tn":"7","dv":"5×3 per target","notes":"Up to five consecutive hexes. Roll for each target.","uses":1,"strike":true,"bv":440,"id":"strike-strafing"},{"name":"Light Air Cover","kind":"Aerospace","costs":[5],"tn":"4 / 9 / 11","dv":"—","notes":"Interception TN for light attacks, heavy air strike, and heavy bombing or strafing, respectively.","uses":1,"strike":true,"bv":100,"id":"strike-light-air-cover"},{"name":"Heavy Air Cover","kind":"Aerospace","costs":[8],"tn":"9 / 5 / 6","dv":"—","notes":"Interception TN for light attacks, heavy air strike, and heavy bombing or strafing, respectively.","uses":1,"strike":true,"bv":160,"id":"strike-heavy-air-cover"},{"name":"Thumper","kind":"Artillery","costs":[12],"tn":"8","dv":"15/5","notes":"Damage from center outward. One-turn delay. Misses scatter.","uses":1,"strike":true,"bv":240,"id":"strike-thumper"},{"name":"Sniper","kind":"Artillery","costs":[18],"tn":"8","dv":"20/10","notes":"Damage from center outward. One-turn delay. Misses scatter.","uses":1,"strike":true,"bv":360,"id":"strike-sniper"},{"name":"Long Tom","kind":"Artillery","costs":[28],"tn":"8","dv":"25/15/5","notes":"Damage from center outward. One-turn delay. Misses scatter.","uses":1,"strike":true,"bv":560,"id":"strike-long-tom"},{"name":"Light Minefield","kind":"Minefield","costs":[4],"tn":"9","dv":"5×2","notes":"Spend one grouping on a successful activation.","uses":2,"strike":true,"bv":80,"id":"strike-light-minefield"},{"name":"Medium Minefield","kind":"Minefield","costs":[8],"tn":"8","dv":"5×4","notes":"Spend one grouping on a successful activation.","uses":4,"strike":true,"bv":160,"id":"strike-medium-minefield"},{"name":"Heavy Minefield","kind":"Minefield","costs":[12],"tn":"7","dv":"5×6","notes":"Spend one grouping on a successful activation.","uses":6,"strike":true,"bv":240,"id":"strike-heavy-minefield"},{"kind":"Emplacement","role":"Ambusher","roleStatus":"homebrew","homebrew":true,"faction":"Inner Sphere","mp":"0","tmm":"0","range":"3/6/9","skill":"5/4","dv":"5×4 (20 total)","weapon":"4× Medium Laser","arc":"360°","ammo":"Unlimited","specials":"Immobile, Spotter","id":"asset-quad-medium-laser-turret","name":"Quad Medium Laser Turret","costs":[16,19],"dc":"10","th":"8"},{"kind":"Emplacement","role":"Ambusher","roleStatus":"homebrew","homebrew":true,"faction":"Inner Sphere","mp":"0","tmm":"0","range":"3/6/9","skill":"5/4","dv":"5×4 (20 total)","weapon":"4× Medium Laser","arc":"360°","ammo":"Unlimited","specials":"Immobile, Spotter","id":"asset-quad-medium-laser-turret-lightly-armored","name":"Quad Medium Laser Turret · Lightly Armored","costs":[13,15],"dc":"8","th":"5"},{"kind":"Emplacement","role":"Ambusher","roleStatus":"homebrew","homebrew":true,"faction":"Inner Sphere","mp":"0","tmm":"0","range":"3/6/9","skill":"5/4","dv":"5×4 (20 total)","weapon":"4× Medium Laser","arc":"360°","ammo":"Unlimited","specials":"Immobile, Spotter","id":"asset-quad-medium-laser-turret-hardened","name":"Quad Medium Laser Turret · Hardened","costs":[20,23],"dc":"12","th":"8"},{"kind":"Emplacement","role":"Ambusher","roleStatus":"homebrew","homebrew":true,"faction":"Inner Sphere","mp":"0","tmm":"0","range":"3/6/9","skill":"5/4","dv":"5×4 (20 total)","weapon":"4× Medium Laser","arc":"360°","ammo":"Unlimited","specials":"Immobile, Spotter","id":"asset-quad-medium-laser-turret-retractable","name":"Quad Medium Laser Turret · Retractable Hardened","costs":[24,28],"dc":"12","th":"8","notes":"While retracted, it cannot attack or spot and gains protection from its surrounding structure."}];

 // Variant years from published unit data as represented in MegaMek Data.
 // https://github.com/MegaMek/mm-data/tree/main/data/mekfiles
 const variantYears={
 "asset-ferret": 2904,
 "asset-karnov-transport": 2600,
 "asset-marten": 3021,
 "asset-karnov-upgrade": 3055,
 "asset-karnov-gunship": 3039,
 "asset-sprint": 3052,
 "asset-ripper": 2680,
 "asset-cobra": 2620,
 "asset-hawk-moth": 3060,
 "asset-karnov-ac": 3039,
 "asset-cavalry": 3054,
 "asset-yellow-jacket": 3058,
 "asset-mantis": 3061,
 "asset-karnov-ba-transport": 3063,
 "asset-karnov-artillery": 3039,
 "asset-elemental": 2868,
 "asset-elemental-iii": 3091,
 "asset-inner-sphere": 3050,
 "asset-behemoth": 2952,
 "asset-behemoth-davion": 3087,
 "asset-behemoth-kurita": 3062,
 "asset-behemoth-kurita-upgrade": 3140,
 "asset-demolisher": 2803,
 "asset-demolisher-cell": 3111,
 "asset-demolisher-clan": 3058,
 "asset-demolisher-gauss": 3053,
 "asset-eurus-prime": 3146,
 "asset-eurus-a": 3146,
 "asset-manticore": 2575,
 "asset-manticore-c3s": 3063,
 "asset-manticore-hppc": 3074,
 "asset-manticore-xl": 3117,
 "asset-ontos": 2832,
 "asset-ontos-3053": 3053,
 "asset-ontos-chemical-laser": 3148,
 "asset-ontos-light-gauss": 3065,
 "asset-patton": 3027,
 "asset-patton-taurian": 3115,
 "asset-patton-ultra": 3062,
 "asset-patton-xl": 3120,
 "asset-schrek-ac": 2916,
 "asset-schrek-gauss": 3119,
 "asset-schrek-ppc": 2813,
 "asset-schrek-ppc-xl": 3058,
 "asset-sturmfeur": 3018,
 "asset-sturmfeur-assault": 3150,
 "asset-sturmfeur-cell": 3149,
 "asset-sturmfeur-srm": 3023,
 "asset-von-luckner-k65n": 2612,
 "asset-von-luckner-k70": 3008,
 "asset-von-luckner-k75n": 3062,
 "asset-von-luckner-k85n": 3135,
 "asset-bulldog": 2673,
 "asset-bulldog-chemical": 3146,
 "asset-bulldog-erll": 3098,
 "asset-bulldog-plasma": 3115,
 "asset-enyo": 3063,
 "asset-enyo-er-pulse": 3083,
 "asset-galleon-gal-100": 2692,
 "asset-vedette": 2943,
 "asset-vedette-armor": 3111,
 "asset-vedette-cell": 3075,
 "asset-vedette-ultra": 3054,
 "asset-lrm-carrier": 2470,
 "asset-lrm-carrier-3055": 3055,
 "asset-lrm-carrier-clan": 3106,
 "asset-arrow-iv-carrier": 3058,
 "asset-mobile-long-tom": 2602,
 "asset-mobile-long-tom-25f": 2695,
 "asset-pike": 2987,
 "asset-pike-clan": 3055,
 "asset-pike-lb-x": 3134,
 "asset-pike-missile": 2993,
 "asset-srm-carrier": 2470,
 "asset-srm-carrier-3054": 3054,
 "asset-srm-carrier-c3": 3065,
 "asset-srm-carrier-clan": 3106,
 "asset-condor": 2564,
 "asset-condor-laser": 3061,
 "asset-condor-ultra": 3113,
 "asset-condor-upgrade": 3066,
 "asset-drillson": 3025,
 "asset-drillson-clan": 3136,
 "asset-drillson-mml": 3087,
 "asset-drillson-streak": 3053,
 "asset-epona-prime": 2884,
 "asset-epona-a": 2884,
 "asset-hephaestus-prime": 3064,
 "asset-j-edgar": 2722,
 "asset-j-edgar-light-ppc": 3085,
 "asset-j-edgar-tag": 3053,
 "asset-j-edgar-x-pulse": 3144,
 "asset-maxim": 2689,
 "asset-pegasus": 2791,
 "asset-pegasus-3058": 3058,
 "asset-pegasus-c3": 3070,
 "asset-pegasus-upgrade": 3091,
 "asset-savannah-master": 3025,
 "asset-savannah-master-interdictor": 3077,
 "asset-savannah-master-reflective": 3094,
 "asset-savannah-master-sl": 3033,
 "asset-hetzer": 2887,
 "asset-hetzer-cell": 3090,
 "asset-hetzer-clan": 3107,
 "asset-hetzer-srm": 2957,
 "asset-skulker": 2659,
 "asset-skulker-c3m": 3077,
 "asset-skulker-clan": 3087,
 "asset-skulker-srm": 2901,
 "asset-warrior-h-7": 2957,
 "asset-warrior-h-7c": 2974,
 "asset-warrior-h-7f": 3143,
 "asset-warrior-h-8": 3054,
 "asset-coolant-truck-135-k": 2583,
 "asset-coolant-truck-hover": 2602,
 "asset-mash-truck": 2671,
 "asset-mash-truck-ams": 3148,
 "asset-mobile-hq": 2620,
 "asset-mobile-hq-browning": 2625,
 "asset-ordnance-transport-j-27": 2650,
 "asset-ordnance-transport-armor": 2833,
 "asset-savior-repair-vehicle": 3059
};
 for(const card of catalog){
  if(card.id.startsWith('reference-'))continue;
  card.introductionYear=variantYears[card.id]??2500;
  card.scenarioIntroduction=!Object.hasOwn(variantYears,card.id);
  if(/^Primitive .* (Cannon|Battery)$/.test(card.name))card.specials+=', Power Independent';
 }
 const availableInYear=(card,year)=>!year||card.id.startsWith('objective-')||card.introductionYear<=year;
 const byId=new Map(catalog.map(card=>[card.id,card]));
 byId.set('asset-demolisher-heavy-tank-card',byId.get('asset-demolisher'));
 const referenceCards=catalog.filter(card=>card.checkTable||card.abilities);
 const persistentKinds=new Set(['VTOL','Tracked','Wheeled','Hover','Missile & artillery carrier','Logistics & command','Infantry','Battle Armor','Emplacement']);
 const persistentCatalog=catalog.flatMap(card=>{
  if(/^objective-(?:hardened-|advanced-|strategic-|light-|extended-range-)?(?:radar|ecm)/.test(card.id))return [{...card,infrastructureObjective:true,costs:[card.radius>=8?15:10]}];
  return !card.strike&&!card.printOnly&&!card.engineering&&card.costs?.length&&(persistentKinds.has(card.kind)||card.infrastructureOnly||card.interception)?[card]:[];
 });
 const persistentById=new Map(persistentCatalog.map(card=>[card.id,card]));
 const supportCatalog=catalog.filter(card=>!card.checkTable&&!card.abilities);
 const objectiveVisibilityKey='mercenaries-hide-bsp-objectives';
 let hideObjectives=false;
 try{hideObjectives=localStorage.getItem(objectiveVisibilityKey)==='true';}catch{}
 const catalogCards=()=>hideObjectives?supportCatalog.filter(card=>!card.printOnly):supportCatalog;
 const categoryGroups=[
  ['air','Air assets'],['tanks','Tanks'],['anti-aircraft','Anti-aircraft'],['objectives','Objectives'],['homebrew','Homebrew']
 ];
 function inCategory(card,category){
  if(!category)return true;
  if(category==='anti-aircraft')return Boolean(card.interception||card.specials?.split(', ').includes('AA'));
  if(category==='Emplacement'&&card.interception)return true;
  if(category==='objectives')return Boolean(card.printOnly&&!card.checkTable&&!card.abilities);
  if(category==='homebrew')return Boolean(card.homebrew);
  if(category==='air')return ['VTOL','Aerospace'].includes(card.kind);
  if(category==='tanks')return card.kind==='Tracked'||/^(Hetzer|Condor|Drillson|Epona|Hephaestus)\b/.test(card.name);
  return card.kind===category;
 }
 const glyph={'Battle Armor':'BA','Infantry':'IN','Emplacement':'EM','Tracked':'TR','Missile & artillery carrier':'MC',
  'Hover':'HV','Wheeled':'WH','VTOL':'VT','Logistics & command':'LC','Aerospace':'AS','Artillery':'AR','Minefield':'MF'};
 const fresh=()=>({name:'',budget:null,entries:[],plan:null});
 const validNumber=(value,max)=>Number.isSafeInteger(value)&&value>=0&&value<=max;
 function restore(data,allowPlan=true){
  const result=fresh();
  if(!data||typeof data!=='object')return result;
  result.name=typeof data.name==='string'?data.name.slice(0,100):'';
  result.budget=validNumber(data.budget,100000)?data.budget:null;
  const ids=new Set();
  if(Array.isArray(data.entries))for(const item of data.entries.slice(0,500)){
   const card=byId.get(item?.asset);
   if(!card||card.printOnly||typeof item.id!=='string'||item.id.length>80||ids.has(item.id)||!validNumber(item.cost,100000))continue;
   ids.add(item.id);
   const max=card.uses||1;
   result.entries.push({id:item.id,asset:card.id,cost:item.cost,grade:item.grade===1?1:0,
    used:validNumber(item.used,max)?item.used:0,carriedFrom:typeof item.carriedFrom==='string'?item.carriedFrom.slice(0,80):undefined});
  }
  if(allowPlan&&data.plan&&typeof data.plan.id==='string'){
   const plan=data.plan;
   const length=Math.max(1,Math.min(120,Math.floor(Number(plan.length)||1)));
   result.plan={id:plan.id.slice(0,120),name:String(plan.name||'').slice(0,120),length,
    start:validNumber(plan.start,100000)?plan.start:1,month:validNumber(plan.month,length)&&plan.month>0?plan.month:1,
    months:Object.fromEntries(Object.entries(plan.months||{}).filter(([key])=>/^[1-9]\d*$/.test(key)&&Number(key)<=length).map(([key,value])=>[key,{
     ...restore(value,false),plan:undefined,scale:validNumber(value?.scale,100)&&value.scale>0?value.scale:1,
     deployed:validNumber(value?.deployed,1000000)?value.deployed:0,
     units:Array.isArray(value?.units)?value.units.filter(x=>typeof x==='string').slice(0,1000):[],
     pilots:Array.isArray(value?.pilots)?value.pilots.filter(x=>typeof x==='string').slice(0,1000):[],
     quiet:value?.quiet===true,construction:validNumber(value?.construction,100000)?value.construction:0,
     engineering:validNumber(value?.engineering,100000)?value.engineering:0,
     repair:validNumber(value?.repair,100000)?value.repair:0,sustainment:validNumber(value?.sustainment,100000)?value.sustainment:0,
     confirmed:value?.confirmed===true
    }]))};
  }
  if(result.plan&&!result.plan.months[result.plan.month])result.plan.months[result.plan.month]=newMonth(1);
  return result;
 }
 const plan=()=>state.support.plan;
 function newMonth(scale,previous){
  return {...fresh(),scale:previous?.scale||scale,deployed:0,units:previous?.units.slice()||[],pilots:[],confirmed:false};
 }
 function currentMonth(){
  const contract=plan();
  if(!contract)return state.support;
  return contract.months[contract.month];
 }
 const selected=currentMonth;
 function limits(scale,deployed){
  const maxBV=3000*scale,base=32*scale;
  const bonus=Math.min(base,Math.floor(Math.max(0,maxBV-deployed)/20));
  return {maxBV,base,bonus,allowance:base+bonus};
 }
 function deploymentUnits(){
  return state.roster.map(unit=>{
   const pilot=state.pilots.find(pilot=>pilot.id===unit.pilotId);
   return {id:unit.id,name:unit.unit||'Unnamed unit',pilot,bv:Math.max(0,Math.round(numeric(unit.bv)))};
  });
 }
 function openDeployment(){
  const current=selected(),contract=plan(),dialog=$('#bsp-deployment');
  if(!contract)return;
  if(current.quiet){notify('Use Manage installations to spend quiet-phase BSP on Field Engineering and minefields.');return;}
  dialog.querySelector('h2').textContent='Deployment · Month '+contract.month;
  dialog.querySelector('[name="scale"]').value=current.scale;
  const areas=dialog.querySelector('[data-bsp-units]');
  areas.innerHTML=deploymentUnits().map(unit=>'<label class="inline-check"><input type="checkbox" name="unit" value="'+esc(unit.id)+'"'+
   (current.units.includes(unit.id)?' checked':'')+'>'+esc(unit.name)+(unit.pilot?' · '+esc(unit.pilot.name||'Unnamed pilot'):'')+' · '+money(unit.bv)+' BV</label>').join('')||
   '<p>Add units on the Force sheet to include them in a deployment.</p>';
  if(!dialog.open)dialog.showModal();
  previewDeployment();
 }
 function deployedMilitia(){
  const current=plan();
  const signed=activeContract();
  const terms=signed?.signedAt===current?.id?signed?.contract:state.draft?.id===current?.id?state.contract:null;
  return ContractBoard.militiaPlan(terms);
 }
 function readDeployment(form){
  const fields=new FormData(form);
  const scale=Math.max(1,Math.min(100,Math.floor(Number(fields.get('scale'))||1)));
  const set=new Set(fields.getAll('unit'));
  const units=deploymentUnits().filter(unit=>set.has(unit.id));
  const companyBV=units.reduce((sum,unit)=>sum+unit.bv,0);
  const militia=deployedMilitia();
  const militiaBV=militia?.adjustedBV??(militia?30*scale*militia.share:0);
  const deployed=companyBV+militiaBV;
  return {scale,units,deployed,companyBV,militia,militiaBV,...limits(scale,deployed)};
 }
 function previewDeployment(){
  const form=$('#bsp-deployment-form');
  const summary=readDeployment(form);
  $('#bsp-deployment-summary').textContent=(summary.militia?money(summary.companyBV)+' / '+money(summary.maxBV-summary.militiaBV)+
   ' company BV · '+money(summary.militiaBV)+' BV '+(summary.militia.adjustedBV===null?'reserved':'deducted')+' for '+summary.militia.units.length+' trainee ’Mechs · ':'')+money(summary.deployed)+' / '+money(summary.maxBV)+' BV deployed · '+summary.base+' base + '+summary.bonus+' converted = '+summary.allowance+' BSP';
 }
 function beginOffer(offer){
  if(plan()?.id!==offer.id){
   const length=Math.max(1,Math.min(120,Math.floor(Number(offer.months)||1)));
   const scale=Math.max(1,Math.min(100,Math.floor(Number(offer.scale)||1)));
   state.support.plan={id:offer.id,name:offer.name,length,start:state.month,month:1,months:{1:newMonth(scale)}};
  }
  save();
  openDeployment();
 }
 function bindContract(entry){
  const contract=plan();
  if(contract&&entry.offerId&&contract.id===entry.offerId){contract.id=entry.signedAt;contract.start=entry.startMonth;save();if(!selected().confirmed)openDeployment();return;}
  beginOffer({id:entry.signedAt,name:entry.contract.name,months:entry.contract.months,scale:entry.contract.scale||state.force.scale});
 }
 function applyInfrastructureSchedule(entry){
  const contract=plan(),tracks=Number(entry.contract.infrastructureTracks),transit=Number(entry.contract.infrastructureTransit)||0;
  if(!contract||contract.id!==entry.signedAt||!tracks||!Infrastructure.installationsFor(entry).length)return;
  const operational=Math.max(1,contract.length-transit);
  const count=Math.min(tracks,operational);
  const combat=new Set(Array.from({length:count},(_,i)=>transit+1+(count===1?0:Math.round(i*(operational-1)/(count-1)))));
  for(let month=1;month<=contract.length;month++){
   const current=contract.months[month]??=newMonth(contract.months[1]?.scale||1);
   if(!current.confirmed&&!current.entries.length)current.quiet=!combat.has(month);
  }
  if(selected().quiet&&$('#bsp-deployment').open)$('#bsp-deployment').close();
  save();
 }
 function infrastructurePhase(entry){
  const contract=plan();
  const month=Math.max(1,Math.min(Number(entry.contract.months)||1,(entry.resolution?.month||state.month)-entry.startMonth+1));
  const value=contract?.id===entry.signedAt?contract.months[month]:entry.supportPlan?.months?.[month];
  const charges={construction:value?.construction||0,repair:value?.repair||0,sustainment:value?.sustainment||0,engineering:value?.engineering||0};
  const scale=value?.scale||Math.max(1,Math.min(100,Math.floor(Number(entry.contract.scale)||1)));
  const budget=value?.quiet?limits(scale,0).base:value?.budget||0;
  return {month,quiet:Boolean(value?.quiet),budget,...charges,remaining:Math.max(0,budget-(value?.entries||[]).reduce((sum,row)=>sum+row.cost,0)-
   charges.construction-charges.repair-charges.sustainment-charges.engineering)};
 }
 function infrastructureSchedule(entry){
  const contract=plan()?.id===entry.signedAt?plan():entry.supportPlan;
  const length=Math.max(1,Math.min(120,Math.floor(Number(entry.contract.months)||1)));
  return Array.from({length},(_,index)=>({month:index+1,quiet:Boolean(contract?.months[index+1]?.quiet)}));
 }
 function spendInfrastructure(entry,cost,kind){
  const phase=infrastructurePhase(entry),contract=plan(),current=selected();
  const elapsed=state.month-entry.startMonth+1;
  if(contract?.id!==entry.signedAt||contract.month!==phase.month||elapsed!==phase.month||
   (phase.quiet?kind!=='engineering':!current.confirmed)||cost>phase.remaining)return false;
  current[kind]=(current[kind]||0)+cost;
  return true;
 }
 function setInfrastructureQuiet(entry,quiet){
  const phase=infrastructurePhase(entry),contract=plan(),current=contract?.months[phase.month];
  if(contract?.id!==entry.signedAt||!current||(quiet!==Boolean(current.quiet)&&(current.entries.length||phase.construction||phase.repair||phase.sustainment||phase.engineering)))return false;
  current.quiet=quiet;
  if(quiet)current.confirmed=false;
  return true;
 }
 function showMonth(value,prompt=true){
  const contract=plan();
  if(!contract||!validNumber(value,contract.length)||!value)return;
  const prior=contract.months[value-1];
  if(!contract.months[value])contract.months[value]=newMonth(contract.months[1]?.scale||1,prior);
  contract.month=value;
  refresh();
  if(prompt&&!selected().confirmed&&!selected().quiet)openDeployment();
 }
 function campaignMonth(entry){
  const contract=plan();
  if(!entry||contract?.id!==entry.signedAt)return;
  const number=state.month-entry.startMonth+1;
  if(number<=contract.length)showMonth(number);
 }
 function participation(entry){
  const contract=plan();
  if(contract?.id!==entry.signedAt)return [];
  const elapsed=state.month-entry.startMonth+1;
  return [...new Set(Object.entries(contract.months).filter(([month,value])=>value.confirmed&&Number(month)<=elapsed)
   .flatMap(([,value])=>value.pilots))];
 }
 function carryAssets(){
  const contract=plan(),current=selected();
  if(!contract||contract.month<=1||!current.confirmed||current.quiet)return;
  const entries=contract.months[contract.month-1]?.entries||[];
  const already=new Set(current.entries.map(entry=>entry.carriedFrom).filter(Boolean));
  const carry=entries.filter(entry=>!byId.get(entry.asset).strike&&!entry.used&&!already.has(entry.id));
  const price=entry=>byId.get(entry.asset).costs?.[entry.grade]??entry.cost;
  const total=carry.reduce((sum,entry)=>sum+price(entry),0);
  if(total>remaining()){notify('Keeping all available assets requires '+total+' BSP. Free some BSP in this month first.');return;}
  if(carry.length+current.entries.length>500){notify('The mission loadout cannot hold more than 500 cards.');return;}
  current.entries.push(...carry.map(entry=>({...entry,id:crypto.randomUUID(),cost:price(entry),carriedFrom:entry.id})));
  refresh();
  notify(carry.length?carry.length+' assets kept in this month’s BSP budget.':'No additional unexpended assets to keep.');
 }
 const budget=()=>selected().quiet?limits(selected().scale||1,0).base:selected().budget??(plan()?0:Math.max(0,Math.min(100000,Math.floor(numeric(state.force.bsp)))));
 const allocated=()=>selected().entries.reduce((sum,entry)=>sum+entry.cost,0)+(selected().construction||0)+(selected().repair||0)+(selected().sustainment||0)+(selected().engineering||0);
 const remaining=()=>budget()-allocated();
 const uses=card=>card.uses||1;
 let filter='',availableYear='',kind='',scope='all',affordable=false,openEntry,openCard;
 const printSelection=new Set();
 let includeReferences=false;
 const roles=['Ambusher','Brawler','Fire Support','Juggernaut','Missile Boat','Scout','Skirmisher','Sniper','Striker','Transport'];
 let role='';
 function matchesCatalogFilters(card){
  const normalized=[card.name,card.kind,card.role,card.homebrew?'Homebrew':'',card.faction,card.weapon,card.specials,card.missionFunction,card.abilities?.flat().join(' '),card.costs?.join(' ')].filter(Boolean).join(' ').toLowerCase();
  return availableInYear(card,Number(availableYear))&&(!filter||normalized.includes(filter.trim().toLowerCase()))&&
   (!role||card.role===role)&&(scope==='all'||(card.printOnly?scope==='objectives':scope===(card.strike?'strikes':'assets')))&&
   (!affordable||card.costs?.some(cost=>cost<=remaining()));
 }
 function shown(card){return inCategory(card,kind)&&matchesCatalogFilters(card);}
 function categoryOptions(){
  const available=catalogCards().filter(matchesCatalogFilters);
  const types=[...new Set(available.filter(card=>!card.printOnly).map(card=>card.kind))].sort();
  const groups=categoryGroups.filter(([id])=>available.some(card=>inCategory(card,id)));
  const options=[...groups,...types.map(type=>[type,type])];
  if(kind&&!options.some(([id])=>id===kind))kind='';
  return '<option value="">All categories</option>'+options.map(([id,label])=>
   '<option value="'+esc(id)+'"'+(kind===id?' selected':'')+'>'+esc(label)+'</option>').join('');
 }
 function money(value){return fmt.format(value);}
 const vehicleIcons={
  "Behemoth":[10,16,248,195],
  "Demolisher":[258,16,246,195],
  "Eurus":[504,16,228,195],
  "Manticore":[732,16,219,195],
  "Ontos":[951,16,201,195],
  "Patton":[1152,16,203,195],
  "Schrek":[1355,16,178,195],
  "Sturmfeur":[10,224,236,187],
  "Von Luckner":[246,224,247,187],
  "Bulldog":[493,224,220,187],
  "Enyo":[713,224,219,187],
  "Galleon":[932,224,204,187],
  "Vedette":[1136,224,205,187],
  "Hetzer":[1341,224,192,187],
  "Skulker":[10,425,228,181],
  "LRM Carrier":[238,425,227,181],
  "SRM Carrier":[465,425,223,181],
  "Pike":[688,425,210,181],
  "Arrow IV Carrier":[898,425,217,181],
  "Mobile Long Tom":[1115,425,218,181],
  "Condor":[1333,425,200,181],
  "Drillson":[10,618,227,179],
  "Epona":[237,618,229,179],
  "Hephaestus":[466,618,226,179],
  "J. Edgar":[692,618,212,179],
  "Maxim":[904,618,212,179],
  "Pegasus":[1116,618,212,179],
  "Savannah Master":[1328,618,205,179],
  "Warrior – H-7":[10,811,225,194],
  "Warrior – H-8":[235,811,215,194],
  "Coolant Truck":[450,811,217,194],
  "MASH Truck":[667,811,198,194],
  "Mobile HQ":[865,811,230,194],
  "Ordnance Transport":[1095,811,221,194],
  "Savior Repair Vehicle":[1316,811,217,194]
 };
 const supportIcons={
  "asset-foot":[18,11,249,209],
  "asset-jump":[272,11,243,209],
  "asset-mechanized-motorized":[520,11,246,209],
  "asset-inner-sphere":[771,11,247,209],
  "asset-elemental":[1023,11,244,209],
  "asset-elemental-iii":[1272,11,241,209],
  "strike-light-air-strike":[520,225,246,193],
  "strike-heavy-air-strike":[771,225,247,193],
  "strike-light-bombing":[1023,225,244,193],
  "strike-heavy-bombing":[1272,225,241,193],
  "strike-strafing":[18,423,249,193],
  "strike-light-air-cover":[272,423,243,193],
  "strike-heavy-air-cover":[520,423,246,193],
  "strike-thumper":[771,423,247,193],
  "strike-sniper":[1023,423,244,193],
  "strike-long-tom":[1272,423,241,193],
  "strike-light-minefield":[18,621,249,180],
  "strike-medium-minefield":[272,621,243,180],
  "strike-heavy-minefield":[520,621,246,180],
  "Coolant Truck":[771,621,247,180],
  "MASH Truck":[1023,621,244,180],
  "Ordnance Transport":[1272,621,241,180],
  "Mobile HQ":[18,807,249,203],
  "Savior Repair Vehicle":[272,807,243,203]
 };
 const vtolIcons={
  "asset-ferret":[29,28,303,296],
  "asset-marten":[346,28,303,296],
  "asset-sprint":[660,28,303,296],
  "asset-karnov-gunship":[976,28,303,296],
  "asset-hawk-moth":[1291,28,303,296],
  "asset-karnov-ac":[29,335,303,296],
  "asset-cavalry":[346,335,303,296],
  "asset-yellow-jacket":[660,335,303,296],
  "asset-mantis":[976,335,303,296],
  "asset-karnov-transport":[1291,335,303,296],
  "asset-karnov-upgrade":[29,638,303,296],
  "asset-ripper":[346,638,303,296],
  "asset-cobra":[660,638,303,296],
  "asset-karnov-ba-transport":[976,638,303,296],
  "asset-karnov-artillery":[1291,638,303,296]
 };
 const bridgeIcons={
  'objective-bridge-light':[42,14,352,340],
  'objective-bridge-standard':[410,14,352,340],
  'objective-bridge-heavy':[778,14,352,340],
  'objective-bridge-hardened':[1147,14,351,340]
 };
 const updatedObjectiveIcons={
  "objective-turret-control-center":[519,14,249,239],
  "objective-command-center":[772,14,249,239],
  "objective-hardened-command-center":[772,14,249,239],
  "objective-intelligence-archive":[1022,14,249,239],
  "objective-research-laboratory":[1275,14,249,239],
  "objective-hardened-research-laboratory":[1275,14,249,239],
  "objective-battlemech-factory":[12,263,249,239],
  "objective-vehicle-repair-facility":[268,263,249,239],
  "objective-battlemech-repair-facility":[268,263,249,239],
  "objective-fuel-depot":[519,263,249,239],
  "objective-ammunition-depot":[772,263,249,239],
  "objective-supply-warehouse":[1022,263,249,239],
  "objective-surface-mine":[1275,263,249,239],
  "objective-mining-headframe":[1275,263,249,239],
  "objective-hydroelectric-dam":[12,508,249,239],
  "objective-fusion-power-plant":[268,508,249,239],
  "objective-hardened-power-plant":[268,508,249,239],
  "objective-bridge-standard":[519,508,249,239],
  "objective-railway-bridge":[519,508,249,239],
  "objective-tunnel-entrance":[772,508,249,239],
  "objective-hardened-tunnel-entrance":[772,508,249,239],
  "objective-military-gate":[1022,508,249,239],
  "objective-prison-compound":[1275,508,249,239],
  "objective-dropship-landing-pad":[12,756,249,239],
  "objective-spaceport-terminal":[268,756,249,239],
  "objective-cargo-container":[519,756,249,239],
  "objective-escape-pod":[772,756,249,239],
  "objective-downed-battlemech":[1022,756,249,239],
  "objective-downed-dropship":[1275,756,249,239]
 };
 const antiAircraftIcons={
  "asset-primitive-twin-aa-cannon":[9,19,368,459],
  "asset-light-aa-gun-emplacement":[393,19,367,459],
  "asset-primitive-heavy-aa-battery":[776,19,368,459],
  "asset-heavy-aa-gun-emplacement":[1159,19,369,459],
  "asset-mobile-aa-gun":[96,511,429,483],
  "asset-aa-missile-emplacement":[559,511,415,483],
  "asset-mobile-aa-missile-carrier":[1009,511,429,483]
 };
 const objectiveIcons={
  "objective-communications-tower":[894,818,210,110],
  "objective-military-communications-array":[5,226,217,126],
  "objective-turret-control-center":[676,226,210,126],
  "objective-command-center":[454,226,214,126],
  "objective-hardened-command-center":[676,629,210,120],
  "objective-intelligence-archive":[454,428,214,125],
  "objective-fusion-power-plant":[676,14,210,141],
  "objective-hardened-power-plant":[676,14,210,141],
  "objective-fuel-depot":[1112,14,205,141],
  "objective-ammunition-depot":[1325,14,207,141],
  "objective-hardened-ammunition-vault":[894,428,210,125],
  "objective-supply-warehouse":[1325,226,207,126],
  "objective-vehicle-repair-facility":[894,226,210,126],
  "objective-battlemech-repair-facility":[894,226,210,126],
  "objective-vtol-landing-pad":[1112,818,205,110],
  "objective-dropship-landing-pad":[1112,428,205,125],
  "objective-airfield-control-tower":[5,629,217,120],
  "objective-spaceport-terminal":[1325,428,207,125],
  "objective-railway-bridge":[230,14,216,141],
  "objective-tunnel-entrance":[454,629,214,120],
  "objective-hardened-tunnel-entrance":[454,629,214,120],
  "objective-military-gate":[1112,629,205,120],
  "objective-hydroelectric-dam":[454,14,214,141],
  "objective-research-laboratory":[230,428,216,125],
  "objective-hardened-research-laboratory":[230,428,216,125],
  "objective-prison-compound":[676,428,210,125],
  "objective-detention-bunker":[894,629,210,120],
  "objective-secure-vault":[894,428,210,125],
  "objective-star-league-cache":[894,428,210,125],
  "objective-cargo-container":[230,818,216,110],
  "objective-surface-mine":[5,428,217,125],
  "objective-mining-headframe":[5,428,217,125],
  "objective-ore-processing-plant":[894,14,210,141],
  "objective-industrial-refinery":[894,14,210,141],
  "objective-automated-factory":[1112,226,205,126],
  "objective-battlemech-factory":[1112,226,205,126]
 };
 const buildingIcons={
  'objective-small-military':[322,32,292,301],
  'objective-medium-industrial':[923,32,295,301],
  'objective-medium-military':[1225,32,298,301],
  'objective-hardened-military':[14,355,299,301],
  'objective-large-industrial':[322,355,293,301],
  'objective-large-military':[623,355,294,301],
  'objective-large-hardened-military':[923,355,295,301]
 };
 const emplacementIcons={
  'asset-mg-nest':[39,23,281,240],
  'asset-light-emplacement':[334,23,282,240],
  'asset-medium-emplacement':[629,23,282,240],
  'asset-heavy-emplacement':[924,23,281,240]
 };
 function art(card){
  const aliases={platform:'objective-dropship-landing-pad',wall:'objective-military-gate',earth:'objective-tunnel-entrance',tower:'objective-airfield-control-tower',shelter:'objective-detention-bunker',terrain:'objective-railway-station',industrial:'objective-fusion-power-plant',support:'objective-vehicle-repair-facility'};
  if(card.artGroup){
   const alias=aliases[card.artGroup];
   const updated=updatedObjectiveIcons[alias],bounds=updated||objectiveIcons[alias]||updatedObjectiveIcons['objective-supply-warehouse'];
   const [x,y,w,h]=bounds, height=Math.round(h*.65);
   const url=new URL(updated||!objectiveIcons[alias]?'bsp-objective-icons-v2.webp':'bsp-installation-icons.webp',document.baseURI).href;
   return '<span class="bsp-thumb bsp-art" aria-hidden="true"><img alt="" src="'+esc(url)+'" style="width:'+(1536/w*100)+'%;height:'+(1024/height*100)+'%;left:'+(-x/w*100)+'%;top:'+(-y/height*100)+'%"></span>';
  }
  if(card.id==='strike-bluff'){
   const url=new URL('bsp-bluff-v2.webp',document.baseURI).href;
   return '<span class="bsp-thumb bsp-art" aria-hidden="true"><img alt="" src="'+esc(url)+'" style="width:100%;height:100%;left:0;top:0;object-fit:contain"></span>';
  }
  const platform=card.name.match(/^Warrior – H-[78]/)?.[0]||card.name.split(' – ')[0];
  const support=supportIcons[card.id]||supportIcons[platform];
  const vehicle=vehicleIcons[platform];
  const turret=emplacementIcons[card.id]||(card.id.startsWith('asset-quad-medium-laser-turret')?[1217,23,283,240]:null);
  const building=buildingIcons[card.id];
  const vtol=vtolIcons[card.id];
  const bridge=bridgeIcons[card.id];
  const updatedObjective=updatedObjectiveIcons[card.id]||(card.kind==='Target Installations'?(card.specials.includes('ECM')?[12,14,249,239]:[268,14,249,239]):null);
  const installation=objectiveIcons[card.id];
  const turretNetwork=card.id==='objective-turret-control-center'?[806,166,682,302]:
   /^(?:objective-turret-power-generator|objective-hardened-turret-power-generator)$/.test(card.id)?[48,166,682,302]:null;
  const antiAircraft=antiAircraftIcons[card.id];
  const aerospaceDefense=card.interception?(card.id==='asset-light-aerospace-defense'?[19,19,735,983]:[781,19,736,983]):null;
  const bounds=aerospaceDefense||antiAircraft||turretNetwork||updatedObjective||installation||bridge||vtol||building||support||vehicle||turret;
  if(!bounds)return '';
  const [x,y,width,height]=bounds;
  const file=aerospaceDefense?'bsp-aerospace-defense.webp':antiAircraft?'bsp-aa-icons.webp':turretNetwork?'bsp-turret-network.webp':updatedObjective?'bsp-objective-icons-v2.webp':installation?'bsp-installation-icons.webp':bridge?'bsp-bridge-icons.webp':vtol?'bsp-vtol-icons.webp':building?'bsp-building-icons.webp':support?'bsp-support-icons.webp':vehicle?'bsp-vehicle-icons.webp':'bsp-emplacement-icons-v2.webp';
  const url=new URL(file,document.baseURI).href;
  return '<span class="bsp-thumb bsp-art" aria-hidden="true"><img alt="" src="'+esc(url)+'" style="width:'+
   ((vtol?1619:1536)/width*100)+'%;height:'+((vtol?971:1024)/height*100)+'%;left:'+(-x/width*100)+'%;top:'+(-y/height*100)+'%"></span>';
 }
 function face(card){
  const icon=art(card);
  if(icon)return icon;
  const id=card.name.split(/[\s–·]+/).filter(Boolean).map(word=>word[0]).join('').slice(0,3).toUpperCase();
  return '<span class="bsp-thumb" aria-hidden="true"><small>'+esc(card.printOnly?(card.checkTable||card.abilities?'REF':'OBJ'):(glyph[card.kind]||'BS'))+'</small><strong>'+esc(id)+'</strong></span>';
 }
 function costs(card){
  return card.costs?(card.costs.length>1?card.costs[0]+' / '+card.costs[1]+' BSP':card.costs[0]+' BSP'):'Set mission cost';
 }
 function resultCards(){
  const matches=catalogCards().filter(shown).sort((a,b)=>a.name.localeCompare(b.name));
  return matches.length?matches.map(card=>'<button type="button" class="bsp-tile" data-bsp-card="'+card.id+'">'+face(card)+
   '<span><strong>'+esc(card.name)+'</strong><small>'+esc(card.kind+(card.role?' · '+card.role:''))+'</small>'+(card.printOnly?'':'<small>'+esc(costs(card))+'</small>')+
   (card.introductionYear?'<small>'+esc(card.introductionYear+(card.scenarioIntroduction?' · Scenario baseline':''))+'</small>':'')+'</span></button>').join(''):
   '<p>No support matches these filters.</p>';
 }
 function loadout(){
  return selected().entries.map(entry=>{
   const card=byId.get(entry.asset),left=uses(card)-entry.used;
   const status=left?(uses(card)>1?left+' groupings left':'Available'):(card.interception?'Destroyed':'Expended');
   return '<button type="button" class="bsp-tile'+(left?'':' bsp-expended')+'" data-bsp-entry="'+esc(entry.id)+'">'+face(card)+
    '<span><strong>'+esc(card.name)+'</strong><small>'+money(entry.cost)+' BSP'+(entry.grade?' · Veteran':'')+' · '+esc(status)+'</small></span></button>';
  }).join('')||'<p>Choose support from the catalog to build your mission loadout.</p>';
 }
 function render(){
  const mission=selected();
  const contract=plan();
  const signing=activeContract();
  const installationButton=signing?'<button type="button" data-action="installation-history">Manage installations</button>':'';
  const monthControls=contract?'<div class="actions"><strong>'+esc(contract.name)+'</strong><label>Contract month<select id="bsp-month">'+Array.from({length:contract.length},(_,i)=>'<option value="'+(i+1)+'"'+(contract.month===i+1?' selected':'')+'>'+(i+1)+'</option>').join('')+'</select></label><button data-bsp-deploy>Set deployment</button>'+ (contract.month>1?'<button data-bsp-keep>Keep assets</button>':'')+'</div><p>'+ (mission.confirmed?'Scale '+mission.scale+' · '+money(mission.deployed)+' deployed BV · '+limits(mission.scale,mission.deployed).base+' base BSP + '+limits(mission.scale,mission.deployed).bonus+' converted BSP':'Set the deployment to calculate this month’s BSP.')+'</p>':'';
  return '<section class="sheet bsp-planner"><div class="section-head"><h2>Battlefield Support</h2>'+(!contract?'<button type="button" data-bsp-reset>New mission</button>':'')+'</div>'+monthControls+installationButton+(mission.quiet?'<p>Quiet phase · base BSP is available for Field Engineering and minefields. Unused BSP expires at phase end.</p>':'')+(!contract?
   '<form id="bsp-budget" class="fields"><label>Mission name<input name="name" maxlength="100" value="'+esc(mission.name)+'"></label>'+
   '<label>BSP allowance<input type="number" name="budget" min="0" max="100000" step="1" required value="'+budget()+'"></label>'+
   '<button type="submit">Set mission budget</button></form>':'')+
   '<dl class="bsp-totals"><div><dt>Allowance</dt><dd>'+money(budget())+'</dd></div><div><dt>Allocated</dt><dd>'+money(allocated())+'</dd></div>'+
   '<div><dt>Remaining</dt><dd>'+money(remaining())+'</dd></div><div><dt>Expended</dt><dd>'+mission.entries.filter(x=>x.used===uses(byId.get(x.asset))).length+'</dd></div></dl>'+
   (remaining()<0?'<p role="alert">The loadout is over budget. Increase the allowance or remove unused support.</p>':'')+'</section>'+
   '<section class="sheet"><div class="section-head"><h2>Mission loadout</h2><button type="button" data-bsp-print="loadout"'+(mission.entries.length?'':' disabled')+'>Print loadout</button></div><div class="bsp-grid">'+loadout()+'</div></section>'+
   '<section class="sheet"><h2>Support catalog</h2><div class="fields">'+
   '<label>Available by year<input type="number" id="bsp-available-year" min="1" max="9999" placeholder="Any year" value="'+esc(availableYear)+'"></label>'+
   '<label>Search assets and strikes<input type="search" id="bsp-search" value="'+esc(filter)+'"></label>'+
   '<label>Support<select id="bsp-scope">'+[['all','All support'],['assets','Assets'],['strikes','Strikes'],...(!hideObjectives?[['objectives','Objectives']]:[])].map(([id,label])=>
     '<option value="'+id+'"'+(scope===id?' selected':'')+'>'+label+'</option>').join('')+'</select></label>'+
   '<label>Category<select id="bsp-kind">'+categoryOptions()+'</select></label>'+ 
   '<label>Battlefield role<select id="bsp-role"><option value="">All roles</option>'+roles.map(name=>'<option'+(role===name?' selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
   '<label class="inline-check"><input type="checkbox" id="bsp-hide-objectives" '+(hideObjectives?'checked':'')+'> Hide objectives</label>'+
   '<label class="inline-check"><input type="checkbox" id="bsp-affordable" '+(affordable?'checked':'')+'> Within remaining BSP</label>'+
   '</div><div class="actions bsp-print-actions" id="bsp-print-actions">'+printControls()+'</div><div id="bsp-results" class="bsp-grid">'+resultCards()+'</div></section>';
 }
 function facts(card,entry,shopping=false){
  if(card.abilities)return '<dl class="bsp-abilities">'+card.abilities.map(([name,rule])=>'<div><dt>'+esc(name)+'</dt><dd>'+esc(rule)+'</dd></div>').join('')+'</dl>';
  if(card.checkTable){
   const rows=[['Below threshold','—'],['Threshold–10','+0'],['11–20','+1'],['21–30','+2'],['31–40','+3'],['41–50','+4'],['51–60','+5'],['61–70','+6'],['71–80','+7']];
   return '<table class="bsp-check-table"><thead><tr><th scope="col">Damage this turn</th><th scope="col">Modifier</th></tr></thead><tbody>'+
    rows.map(([damage,modifier])=>'<tr><td>'+esc(damage)+'</td><td>'+esc(modifier)+'</td></tr>').join('')+'</tbody></table>';
  }
  const stats=card.strike?[['BSP cost',card.costs[0]],['BV equivalent',card.bv],['Target number',card.tn],['Damage',card.dv]]:
   [[shopping?'Regular BSP':'Normal BSP',card.costs?.[0]],['Veteran BSP',card.costs?.[1]],['Allocated BSP',entry?.cost],['Interception TN',card.interception?byId.get(card.interception).tn:undefined],['Scenario BSP',card.scenarioBsp?.join(' / ')],['Structural points',card.structure],['Coverage',card.radius?card.radius+' hexes':undefined],['Construction',card.construction],
    ['Movement',card.mp],['TMM',card.tmm],['Short / medium / long',card.range],['Skill',entry?card.skill?.split('/')[entry.grade]||card.skill:card.skill],
    ['Damage',card.dv],['Destroy check',card.dc],['Damage threshold',card.th],['Tech base',card.faction],['Weapons',card.weapon],['Firing arc',card.arc],['Ammunition',card.ammo]];
  if(card.engineering){
   stats.push(['Placement',FieldEngineering.placementText(card)],['Relative elevation',card.relativeElevation],['ISC used',0],['Turret mounts',card.mounts||undefined]);
  }
  if(card.introductionYear)stats.unshift([card.scenarioIntroduction?'Scenario baseline':'Introduction year',card.introductionYear]);
  return '<dl class="bsp-facts">'+stats.filter(([,value])=>value!==undefined&&value!==null).map(([label,value])=>
   '<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>';
 }

 function withReferences(cards){
  if(!includeReferences)return cards;
  const ids=new Set(cards.map(({card})=>card.id));
  return [...cards,...referenceCards.filter(card=>!ids.has(card.id)).map(card=>({card}))];
 }
 function printControls(){
  const count=printSelection.size+(includeReferences?referenceCards.filter(card=>!printSelection.has(card.id)).length:0);
  return '<label class="bsp-print-option"><input id="bsp-include-references" type="checkbox"'+(includeReferences?' checked':'')+'> Include references</label>'+'<button type="button" data-bsp-print="role"'+(role?'':' disabled')+'>Select role</button>'+
   '<button type="button" data-bsp-print="category"'+(kind?'':' disabled')+'>Select category</button>'+
   '<button type="button" data-bsp-print="filtered">Select filtered</button><button type="button" data-bsp-print="all">Select all</button>'+
   '<button type="button" data-bsp-print="reference-sheet">Print reference sheet</button>'+
   '<button type="button" data-bsp-print="clear"'+(printSelection.size?'':' disabled')+'>Clear selection</button>'+
   '<button type="button" class="primary" data-bsp-print="selected"'+(count?'':' disabled')+'>Print selected ('+count+')</button>';
 }
 function refreshPrintControls(){
  const actions=$('#bsp-print-actions');if(actions)actions.innerHTML=printControls();
 }
 const homebrewLabel='<span class="bsp-homebrew" role="img" aria-label="Homebrew" title="Homebrew">Homebrew</span>';
 function printCard({card,entry}){
  return '<article class="card'+(card.homebrew?' homebrew':'')+'">'+(card.homebrew?homebrewLabel:'')+'<header>'+face(card)+'<div><small>'+esc(card.kind+(card.role?' · '+card.role:''))+'</small><h2>'+esc(card.name)+'</h2></div></header>'+
   facts(card,entry)+(card.specials&&card.specials!=='—'?'<p><strong>Specials</strong> '+esc(card.specials)+'</p>':'')+
   (card.missionFunction?'<p><strong>Mission function</strong> '+esc(card.missionFunction)+'</p>':'')+
   (card.notes?'<p>'+esc(card.notes)+'</p>':'')+'</article>';
 }
 const printColorOptions=(mode)=>'<label>Print color <select id="print-color">'+
  [['auto','Auto'],['bw','Black and white'],['color','Color']].map(([value,label])=>
   '<option value="'+value+'"'+(mode===value?' selected':'')+'>'+label+'</option>').join('')+'</select></label> ';
 const monochromeCSS=(rules)=>rules.replaceAll('MODE','body[data-print-color="bw"]')+
  '@media print and (color:0), print and (monochrome){'+rules.replaceAll('MODE','body[data-print-color="auto"]')+'}';
 function printable(cards){
  const pages=[];
  for(let i=0;i<cards.length;i+=9)pages.push('<section class="page">'+cards.slice(i,i+9).map(printCard).join('')+'</section>');
  return '<!doctype html><html lang="en"><meta charset="utf-8"><title>Battlefield Support cards</title><style>'+
   '@page{margin:7mm;size:portrait}@page landscape-sheet{size:landscape;margin:7mm}*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#eee;color:#171416}'+
   '.instructions{max-width:195mm;margin:1rem auto;padding:.8rem;background:white}.instructions button{padding:.55rem;font:inherit}'+
   '.page{display:grid;grid-template-columns:repeat(3,63mm);grid-auto-rows:88mm;align-content:start;gap:0 1mm;width:191mm;margin:1rem auto}'+
   '.card{width:63mm;height:88mm;padding:3mm;border:.35mm solid #c04b57;background:#20181c;color:#fbf3f4;overflow:hidden;break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact}'+
   '.card header{display:flex;align-items:center;gap:2mm;padding-bottom:2mm;border-bottom:.35mm solid #e45060;min-height:13mm;color:#ff7f8a}'+
   '.card.homebrew{position:relative}.card.homebrew header{padding-right:12mm}.card .bsp-homebrew{position:absolute;z-index:1;right:-5.5mm;top:5.1mm;width:26mm;height:3.4mm;display:grid;place-items:center;transform:rotate(45deg);background:#8d2636;color:#fff;border-block:.2mm solid #ff9ba6;font-size:5.7pt;line-height:1;font-weight:700;letter-spacing:.05em}'+
   '.card h2{font-size:10pt;line-height:1.12;margin:1mm 0 0;overflow-wrap:anywhere}.card small{font-size:7pt}.card p{font-size:7.25pt;line-height:1.2;margin:1.8mm 0 0}'+
   '.bsp-thumb{display:grid;flex:0 0 11mm;height:11mm;place-content:center;border:.25mm solid #e45060;text-align:center;background:#4a222c}.bsp-thumb strong{font-size:9pt}.bsp-thumb small{font-size:5.5pt}'+
   '.bsp-thumb.bsp-art{display:block;position:relative;overflow:hidden;background:#211e19}.bsp-art img{position:absolute;display:block;max-width:none}'+
   '.bsp-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1mm;margin:2.2mm 0 0}.bsp-facts div{background:#372329;padding:.75mm}.bsp-facts dt{color:#ff929d;font-size:6pt;line-height:1.1}.bsp-facts dd{margin:.45mm 0 0;font-weight:bold;font-size:8pt;overflow-wrap:anywhere}'+
   '.bsp-abilities{margin:1.8mm 0 0;font-size:7pt;line-height:1.13}.bsp-abilities div+div{margin-top:1mm}.bsp-abilities dt{color:#ff929d;font-weight:bold}.bsp-abilities dd{margin:.3mm 0 0}'+
   '.bsp-check-table{border-collapse:collapse;width:100%;margin-top:2mm;font-size:7pt;line-height:1.15;text-align:left}.bsp-check-table th,.bsp-check-table td{padding:.55mm 1mm;border-bottom:.2mm solid #68424c}.bsp-check-table th{color:#ff929d}'+
   'body:not(.landscape) .card.homebrew .bsp-facts{grid-template-columns:repeat(4,minmax(0,1fr));gap:.65mm}body:not(.landscape) .card.homebrew .bsp-facts dd{font-size:7pt}.landscape .page{grid-template-columns:repeat(3,88mm);grid-auto-rows:63mm;width:266mm}.landscape .card{width:88mm;height:63mm}.landscape .card header{min-height:10mm;padding-bottom:1mm}.landscape .card .bsp-thumb{flex-basis:9mm;height:9mm}.landscape .card p{margin-top:1.15mm}.landscape .bsp-facts{grid-template-columns:repeat(5,minmax(0,1fr));margin-top:1.25mm;gap:.65mm}.landscape .bsp-facts div{padding:.5mm}.landscape .bsp-facts dt{font-size:5.7pt}.landscape .bsp-facts dd{font-size:7pt;margin-top:.3mm}.landscape .bsp-abilities{columns:2;column-gap:2mm;font-size:6.75pt;line-height:1.1}.landscape .bsp-abilities div{break-inside:avoid;margin:0 0 .8mm}.landscape .bsp-check-table th,.landscape .bsp-check-table td{padding-block:.35mm}'+
   monochromeCSS('MODE .card,MODE .card header,MODE .card .bsp-thumb,MODE .card .bsp-facts div{background:white;color:black;border-color:black}MODE .card :is(dt,th){color:black}MODE .card .bsp-homebrew{background:black;color:white;border-color:black}MODE .card .bsp-check-table :is(th,td){border-color:#999}MODE .card img{filter:grayscale(1)}')+
   '@media print{.landscape .page{page:landscape-sheet}body{background:white}.instructions{display:none}.page{margin:0;break-inside:avoid}.page:not(:last-child){break-after:page}}'+
   '@media screen and (max-width:1050px){.landscape .page{grid-template-columns:repeat(auto-fit,88mm);width:min(266mm,100%);justify-content:center;row-gap:1mm}}@media screen and (max-width:730px){.page{grid-template-columns:repeat(auto-fit,63mm);width:min(191mm,100%);justify-content:center;row-gap:1mm}.instructions{margin:.7rem}}'+
   '</style><body class="landscape" data-print-color="auto"><header class="instructions"><h1>Battlefield Support cards</h1><p>Print at 100% or Actual Size. Turn off headers and footers. Enable background graphics for dark cards.</p><label>Card orientation <select id="card-orientation"><option value="landscape">Landscape (88 × 63 mm)</option><option value="portrait">Portrait (63 × 88 mm)</option></select></label> '+printColorOptions('auto')+'<button id="print-cards">Print cards</button></header>'+pages.join('')+'</body></html>';
 }
 function referenceSheet(){
  const sections=referenceCards.map(card=>'<section><h2>'+esc(card.name)+'</h2>'+facts(card)+
   (card.notes?'<p class="notes">'+esc(card.notes)+'</p>':'')+'</section>').join('');
  return '<!doctype html><html lang="en"><meta charset="utf-8"><title>Battlefield Support reference sheet</title><style>'+
   '@page{size:portrait;margin:10mm}*{box-sizing:border-box}body{margin:0;color:#20181c;font:9pt/1.22 Arial,sans-serif}'+
   'main,.print-action{max-width:190mm;margin:0 auto}h1{font-size:17pt;margin:0 0 3mm;color:#862735}'+
   '.references{columns:2;column-gap:6mm}section{break-inside:avoid;margin:0 0 2.6mm}h2{margin:0 0 1mm;padding-bottom:.5mm;border-bottom:1px solid #a85a65;color:#862735;font-size:11pt}'+
   'dl{margin:0}dl div+div{margin-top:1.2mm}dt{display:inline;font-weight:bold}dt::after{content:"  " ;white-space:pre}dd{display:inline;margin:0}p.notes{margin:1.1mm 0 0;font-size:8pt}'+
   'table{width:100%;border-collapse:collapse;text-align:left}th,td{padding:.4mm 1mm;border-bottom:1px solid #ddd}.print-action{padding:3mm 0}'+
   monochromeCSS('MODE{color:black;background:white}MODE :is(h1,h2){color:black;border-color:black}MODE :is(th,td){border-color:#999}')+
   '@media print{.print-action{display:none}}@media screen{main{padding:3mm}}@media screen and (max-width:680px){.references{columns:1}}'+
   '</style><body data-print-color="bw"><div class="print-action">'+printColorOptions('bw')+'<button id="print-cards">Print reference sheet</button></div>'+
   '<main><h1>Battlefield Support reference</h1><div class="references">'+sections+'</div></main></body></html>';
 }
 function openPrint(markup){
  const preview=window.open('','_blank');
  if(!preview){notify('Allow pop-ups for the Play Assistant to open the card print preview.');return;}
  preview.document.open();
  preview.document.write(markup);
  preview.document.close();
  preview.document.querySelector('#print-cards').addEventListener('click',()=>preview.print());
  preview.document.querySelector('#card-orientation')?.addEventListener('change',event=>{
   preview.document.body.classList.toggle('landscape',event.target.value==='landscape');
  });
  preview.document.querySelector('#print-color')?.addEventListener('change',event=>{
   preview.document.body.dataset.printColor=event.target.value;
  });
  preview.opener=null;
 }
 function openReferenceSheet(){openPrint(referenceSheet());}
 function openPrintCards(cards){
  if(cards.length)openPrint(printable(cards));
 }
 function printAction(action){
  if(action==='reference-sheet'){openReferenceSheet();return;}
  if(action==='card'){if(openCard)openPrintCards([{card:openCard,entry:openEntry}]);return;}
  if(action==='loadout'){openPrintCards(withReferences(selected().entries.map(entry=>({card:byId.get(entry.asset),entry}))));return;}
  if(action==='selected'){openPrintCards(withReferences(catalog.filter(card=>printSelection.has(card.id)).map(card=>({card}))));return;}
  if(action==='clear')printSelection.clear();
  else if(action==='toggle'&&openCard){
   if(printSelection.has(openCard.id))printSelection.delete(openCard.id);
   else printSelection.add(openCard.id);
   show(openCard,openEntry);
  }else{
   const available=catalogCards();
   const matches=action==='all'?available:action==='category'?available.filter(card=>inCategory(card,kind)):action==='role'?available.filter(card=>card.role===role):available.filter(shown);
   for(const card of matches)printSelection.add(card.id);
  }
  refreshPrintControls();
 }
 function show(card,entry){
  openCard=card;openEntry=entry;
  const dialog=document.querySelector('#bsp-dialog');
  const body=dialog.querySelector('.bsp-card-body');
  dialog.querySelector('h2').textContent=card.name;
  body.innerHTML='<article class="bsp-detail'+(card.homebrew?' homebrew':'')+'">'+(card.homebrew?homebrewLabel:'')+face(card)+'<p class="bsp-category">'+esc(card.kind)+'</p>'+(card.role?'<p><strong>'+esc(card.role)+'</strong></p>':'')+facts(card,entry,!entry)+
   (card.specials&&card.specials!=='—'?'<p><strong>Specials</strong> '+esc(card.specials)+'</p>':'')+
   (card.missionFunction?'<p><strong>Mission function</strong> '+esc(card.missionFunction)+'</p>':'')+
   (card.notes?'<p>'+esc(card.notes)+'</p>':'')+'</article>';
  if(entry){
   const left=uses(card)-entry.used;
   body.insertAdjacentHTML('beforeend','<div class="actions bsp-card-actions"><output>'+esc(uses(card)>1?left+' / '+uses(card)+' groupings left':left?'Available':card.interception?'Destroyed':'Expended')+'</output>'+
    '<button class="primary" data-bsp-use '+(left?'':'disabled')+'>'+(card.interception?'Mark destroyed':uses(card)>1?'Spend one grouping':card.strike?'Expend strike':'Expend asset')+'</button>'+
    (entry.used?'<button data-bsp-undo>'+(card.interception?'Undo destruction':'Undo use')+'</button>':'<button data-bsp-remove>Remove from loadout</button>')+'</div>');
  }else if(card.engineering||card.infrastructureOnly&&!card.printOnly){
   body.insertAdjacentHTML('beforeend','<p>Place or fund this project in the installation record under MSRB History.</p>');
  }else if(selected().quiet){
   body.insertAdjacentHTML('beforeend','<p>Quiet-phase purchases are handled under Field Engineering in MSRB History.</p>');
  }else if(!card.printOnly&&!card.infrastructureOnly){
   const fallback=card.costs?'':'<label>Mission BSP cost<input name="cost" type="number" min="0" max="100000" step="1" required></label><small>The reference provides PV but no mission BSP price for this asset.</small>';
   const buttons=card.costs?.length>1?
    '<fieldset><legend>Recruit as</legend><div class="actions">'+card.costs.map((cost,grade)=>
     '<button type="submit" name="grade" value="'+grade+'">'+(grade===0?'Regular':'Veteran')+' · '+money(cost)+' BSP</button>').join('')+'</div></fieldset>':
    '<button class="primary" type="submit">Add to mission loadout</button>';
   body.insertAdjacentHTML('beforeend','<form id="bsp-purchase" class="bsp-card-actions">'+fallback+
    '<p>Remaining budget <strong>'+money(remaining())+' BSP</strong></p>'+buttons+'</form>');
  }
  body.insertAdjacentHTML('beforeend','<div class="actions bsp-print-actions"><button type="button" data-bsp-print="card">Print card</button><button type="button" data-bsp-print="toggle">'+(printSelection.has(card.id)?'Remove from print selection':'Add to print selection')+'</button></div>');
  if(!dialog.open)dialog.showModal();
 }
 function refresh(){
  if(active==='bsp')$('#panel').innerHTML=render();
  save();
 }
 function updateCatalog(){
  const picker=$('#bsp-kind');
  if(picker){picker.innerHTML=categoryOptions();picker.value=kind;}
  const list=$('#bsp-results');if(list)list.innerHTML=resultCards();refreshPrintControls();
 }
 function add(card,grade,manualCost){
  if(card.printOnly||card.infrastructureOnly||selected().quiet)return false;
  const amount=card.costs?(card.costs[grade]??card.costs[0]):manualCost;
  if(plan()&&!selected().confirmed)return false;
  if(!validNumber(amount,100000)||amount>remaining()||selected().entries.length>=500)return false;
  selected().entries.push({id:crypto.randomUUID(),asset:card.id,grade,cost:amount,used:0});
  return true;
 }
 function listen(renderCampaign){
  document.addEventListener('input',event=>{
   if(event.target.id==='bsp-search'){filter=event.target.value;updateCatalog();}
   if(event.target.id==='bsp-available-year'){availableYear=event.target.value;updateCatalog();}
  });
  document.addEventListener('change',event=>{
   if(event.target.id==='bsp-hide-objectives'){
    hideObjectives=event.target.checked;
    try{localStorage.setItem(objectiveVisibilityKey,String(hideObjectives));}catch{}
    if(hideObjectives){
     if(scope==='objectives')scope='all';
    }
    $('#panel').innerHTML=render();
    $('#bsp-hide-objectives').focus();
    return;
   }
   if(event.target.id==='bsp-include-references'){
    includeReferences=event.target.checked;
    refreshPrintControls();
    $('#bsp-include-references')?.focus();
    return;
   }
   if(event.target.closest('#bsp-deployment-form')){previewDeployment();return;}
   if(event.target.id==='bsp-month'){showMonth(Number(event.target.value));return;}
   if(event.target.id==='bsp-kind')kind=event.target.value;
   else if(event.target.id==='bsp-scope')scope=event.target.value;
   else if(event.target.id==='bsp-role')role=event.target.value;
   else if(event.target.id==='bsp-affordable')affordable=event.target.checked;
   else return;
   updateCatalog();
  });
  document.addEventListener('submit',event=>{
   if(event.target.id==='bsp-deployment-form'){
    event.preventDefault();
    const result=readDeployment(event.target);
    if(result.militia&&result.militia.units.length>ContractBoard.militiaUnitLimit(result.scale)){
     $('#bsp-deployment-summary').textContent='This scale cannot deploy all '+result.militia.units.length+' trainee ’Mechs.';return;
    }
    if(result.deployed>result.maxBV){$('#bsp-deployment-summary').textContent='Deployment exceeds '+money(result.maxBV)+' BV.';return;}
    if(selected().quiet||result.allowance<allocated()){$('#bsp-deployment-summary').textContent='This deployment cannot cover the BSP already committed.';return;}
    Object.assign(selected(),{scale:result.scale,units:result.units.map(unit=>unit.id),pilots:result.units.map(unit=>unit.pilot?.id).filter(Boolean),deployed:result.deployed,budget:result.allowance,confirmed:true});
    $('#bsp-deployment').close();active='bsp';save();renderCampaign();
    return;
   }
   if(!['bsp-budget','bsp-purchase'].includes(event.target.id))return;
   event.preventDefault();
   const data=new FormData(event.target);
   if(event.target.id==='bsp-budget'){
    const next=Number(data.get('budget'));
    if(!validNumber(next,100000))return;
    selected().name=String(data.get('name')).trim();selected().budget=next;
    refresh();return;
   }
   const grade=event.submitter?.value==='1'?1:0;
   const entered=data.get('cost');
   const cost=typeof entered==='string'&&entered.trim()?Number(entered):NaN;
   if(!add(openCard,grade,cost)){
    $('#bsp-message').textContent='This selection does not fit the available BSP or the loadout is full.';return;
   }
   $('#bsp-dialog').close();
   refresh();
  });
  document.addEventListener('click',event=>{
   const print=event.target.closest('[data-bsp-print]');
   if(print){printAction(print.dataset.bspPrint);return;}
   const button=event.target.closest('[data-bsp-card],[data-bsp-entry],[data-bsp-deploy],[data-bsp-keep],[data-bsp-reset],[data-bsp-use],[data-bsp-undo],[data-bsp-remove]');
   if(!button)return;
   const message=$('#bsp-message');if(message)message.textContent='';
   if(button.hasAttribute('data-bsp-deploy')){openDeployment();return;}
   if(button.hasAttribute('data-bsp-keep')){carryAssets();return;}
   if(button.hasAttribute('data-bsp-reset')){
    if(selected().entries.length&&!confirm('Clear the current Battlefield Support loadout and start a new mission?'))return;
    state.support=fresh();refresh();return;
   }
   const {bspCard,bspEntry}=button.dataset;
   if(bspCard){show(byId.get(bspCard));return;}
   if(bspEntry){
    const entry=selected().entries.find(item=>item.id===bspEntry);
    if(entry)show(byId.get(entry.asset),entry);
    return;
   }
   if(!openEntry||!selected().entries.includes(openEntry)){ $('#bsp-dialog').close();return; }
   if(button.hasAttribute('data-bsp-remove')&&!openEntry.used){
    selected().entries=selected().entries.filter(entry=>entry!==openEntry);
    $('#bsp-dialog').close();refresh();return;
   }
   const delta=button.hasAttribute('data-bsp-use')?1:-1;
   openEntry.used=Math.max(0,Math.min(uses(openCard),openEntry.used+delta));
   refresh();show(openCard,openEntry);
  });
 }
 function exportAssetIds(){
  return supportCatalog.filter(card=>!card.printOnly).map(card=>card.id+' = '+card.name+(card.costs?' ('+card.costs.join('/')+' BSP)':''));
 }
 return {fresh,restore,render,listen,beginOffer,bindContract,campaignMonth,participation,applyInfrastructureSchedule,infrastructurePhase,infrastructureSchedule,spendInfrastructure,setInfrastructureQuiet,
  infrastructureCards:()=>persistentCatalog,infrastructureCard:id=>persistentById.get(id),engineeringMinefield:id=>byId.get(id),
  engineeringBridge:id=>{const card=byId.get(id);return card?.scenarioBsp&&card.kind==='Target Bridges'?{...card,costs:[card.scenarioBsp[0]],placement:'crossing',quantity:1}:null;},openReferenceSheet,exportAssetIds,objectiveCards:kind=>supportCatalog.filter(card=>card.printOnly&&(!kind||inCategory(card,kind)))};
})();
