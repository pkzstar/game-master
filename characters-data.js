// Edit this list to change or add characters. Each unit: id, atk, hp, cost, ability, type, effect (optional: unit name)
const GROUPS = [
  { name:"Ninja", units:[
    {id:"a2", atk:30, hp:90, cost:"3 movement (cannot use free movement)", ability:"Flicker Strike", type:"On-hit",
     effect:"Can land on opposite side of an enemy after an attack."},
     {id:"b1", atk:20, hp:50, cost:"FILL IN", ability:"FILL IN", type:"On-hit",
     effect:"FILL IN"},
    {id:"c2", atk:30, hp:80, cost:"3 action (1 time cost)", ability:"Quickstep",  type:"activate > passive",
     effect:"This unit can move 3 spaces for 1 movement."},
          {id:"d1", atk:20, hp:50, cost:"1 action", ability:"thief", type:"On-hit",
     effect:"steal 1 resource from the other player (movement, attack, shield, action)"},
  ]},
  { name:"Swordsman", units:[
    {id:"a3", atk:60, hp:120, cost:"1 attack or 1 action", ability:"Magic Blade",  type:"activate",
     effect:"Can attack up to 2 units away but only 1 unit, lasts till end of turn."},
    {id:"b2", atk:30, hp:120, cost:"Consumes 1 action", ability:"Counter",  type:"On-receiving-hit",
     effect:"Deals 1/4 of the damage taken"},
    {id:"c1", atk:20, hp:50, cost:"none", ability:"Dual Wield",  type:"Passive",
     effect:"Can attack twice per turn."}
  ]},
  { name:"Berserker", units:[
    {id:"a4", atk:80, hp:160, cost:"Pay half current health", ability:"Blood Thirst", type:"On-hit",
     effect:"This unit deals 40 more damage this turn."},
  ]},
  { name:"Tank", units:[
    {id:"a3", atk:20, hp:150, cost:"2 action or 4 defend", ability:"Sturdy Armor",  type:"On-receiving-hit",
     effect:"Reduces damage this unit takes by 1/2. This ability cannot be used with defend."},
    {id:"b2", atk:20, hp:150, cost:"2 movement, 1 action (1 time use, cannot use free movement)", ability:"Undying",  type:"On-receiving-hit",
     effect:"Upon taking lethal damage, survives with 10 HP. Works once."},
    {id:"c4", atk:30, hp:200, cost:"4 action (1 time cost)", ability:"Regeneration",  type:"activate > passive", 
     effect:"This unit regains 10 HP at the start of each of its turns."},
    {id:"d4", atk:30, hp:250, cost:"1 action", ability:"Martyr",  type:"On-ally-receiving-hit",
     effect:"Takes the damage adjacent allies would have taken."}
  ]},
  { name:"Mage", note:"Cleric", note:"Can only attack 2 spaces away", units:[
    {id:"a1", atk:10, hp:100, cost:"Heal: 2 action, Resurrect: 10 action", ability:"Heal / Resurrect", type:"activate",
     effect:"Heal: restores 1/4 of a unit’s max HP.\n\n Resurrect: re-summons one of your units to a space you own within 5 spaces of your game master."},
    {id:"b3", atk:30, hp:100, cost:"2 action, 2 movement, 1 attack", ability:"Magic Blast", type:"activate",
     effect:"Deals 1/2 of the target’s max HP \n(target must be 5 spaces away)."},
    {id:"d4", atk:50, hp:150, cost:" Astral Beam: 4 action, 2 movement, 1 attack, Teleport: 3 action, 3 movement", ability:"Astral Beam/Teleport", type:"activate",
     effect:"Astral Beam: Deals 100 dmg \n(target must be 5 spaces away). \n\n Teleport: swap locations with an allied unit"}
  ]}, 

  { name:"Archer", note:"Can only attack 3 spaces away", units:[
    {id:"a2", atk:30, hp:50, cost:"none", ability:"finishing blow", type:"passive",
     effect:"This attack cannot be blocked"},
    {id:"b3", atk:50, hp:80, cost:"2 attack, 1 action", ability:"Deadeye", type:"on-hit",
     effect:"Deals double damage for this turn."},
    {id:"c1", atk:20, hp:20, cost:"none", ability:"close combat", type:"passive",
     effect:"This unit can attack 1 space away"},
  ]},
  { name:"Lancer", units:[
    {id:"a3", atk:60, hp:120, cost:"1–2 attack", ability:"Impale", type:"on-hit",
     effect:"Deals 1/2 damage to each additional unit hit by this effect. hit the target and up to 2 blocks behind the unit. \nEach attack paid = 1 more block \n(max 2 blocks behind the attack target)."},
    {id:"b3", atk:60, hp:120, cost:"1 attack and 1 action", ability:"Side Sweep", type:"on-hit",
     effect:"Deals 1/2 damage to each additional unit hit by this effect. hit the target and 1 target to the left and right."}
  ]},
  { name:"Rider", units:[
    {id:"4", atk:70, hp:150, cost:"1 movement and 2 action (1 time cost, cannot use free movement)", ability:"Charge", unit:"Rider", type:"activate > passive",
     effect:"Increases damage done this turn by 15 per 3 spaces moved."}
  ]}
];