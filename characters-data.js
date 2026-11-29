// Edit this list to change or add characters. Each unit: id, atk, hp, cost, ability, type, effect (optional: unit name)
const GROUPS = [
  { name:"Ninja", units:[
    {id:"a2", atk:30, hp:90, cost:"3 movement (cannot use free movement)", ability:"Flicker Strike", type:"On-hit",
     effect:"Can land on opposite side of an enemy after an attack."},
    {id:"c2", atk:30, hp:80, cost:"3 action (1 time cost)", ability:"Quickstep",  type:"activate > passive",
     effect:"This unit can move 3 spaces for 1 movement."}
  ]},
  { name:"Swordsman", units:[
    {id:"a3", atk:60, hp:120, cost:"1 attack or 1 action", ability:"Magic Blade",  type:"activate",
     effect:"Can attack up to 2 units away but only 1 unit, lasts till end of turn."},
    {id:"b2", atk:30, hp:120, cost:"Consumes 1 action", ability:"Counter",  type:"On-receiving-hit",
     effect:"Deals 1/4 of the damage taken (rounded to the nearest multiple of 5)."},
    {id:"c1", atk:20, hp:50, cost:"none", ability:"Dual Wield",  type:"Passive",
     effect:"Can attack twice per turn."}
  ]},
  { name:"Axe", note:"Berserker", units:[
    {id:"a4", atk:80, hp:160, cost:"Pay half current health (rounded to the nearest multiple of 5)", ability:"Blood Thirst", type:"On-hit",
     effect:"This unit deals 40 more damage this turn."},
    // {id:"b3", atk:60, hp:120, cost:"x3 movement", ability:"Shatter Weapon",
    //  effect:"Target has 1/4 of its current attack. Cost and effect last 3 turns."},
    // {id:"c2", atk:40, hp:90, cost:"1 attack", ability:"Rupture",
    //  effect:"The struck enemy takes an additional 10 damage for the rest of the turn."}
  ]},
  { name:"Tank", units:[
    {id:"a3", atk:20, hp:150, cost:"2 action or 4 defend", ability:"Sturdy Armor",  type:"On-receiving-hit",
     effect:"Reduces damage this unit takes by 1/2 (rounded to the nearest multiple of 5). This ability cannot be used with defend."},
    {id:"b2", atk:20, hp:150, cost:"2 movement, 1 action (1 time use, cannot use free movement)", ability:"Undying",  type:"On-receiving-hit",
     effect:"Upon taking lethal damage, survives with 10 HP. Works once."},
    {id:"c4", atk:30, hp:200, cost:"4 action (1 time cost)", ability:"Regeneration",  type:"activate > passive", 
     effect:"This unit regains 10 HP at the start of each of its turns."},
    {id:"d4", atk:30, hp:250, cost:"1 action", ability:"Martyr",  type:"On-ally-receiving-hit",
     effect:"Takes the damage adjacent allies would have taken."}
  ]},
  { name:"Mage", note:"Cleric", note:"Can only attack 2 spaces away", units:[
    {id:"a1", atk:10, hp:100, cost:"Heal: 2 action, Resurrect: 10 action", ability:"Heal / Resurrect", type:"activate",
     effect:"Heal restores 1/4 of a unit’s max HP (rounded to the nearest multiple of 5). Resurrect re-summons one of your units to a space you own within 5 spaces of your game master."},
    {id:"b3", atk:30, hp:100, cost:"3 action", ability:"Magic Blast", type:"activate",
     effect:"Deals 1/2 of the target’s max HP (target must be 5 spaces away)."}
  ]},
  { name:"Archer", note:"Can only attack 3 spaces away", units:[
    {id:"a2", atk:30, hp:60, cost:"none", ability:"finishing blow", type:"passive",
     effect:"This attack cannot be blocked"},
    {id:"b3", atk:50, hp:80, cost:"2 attack, 1 action", ability:"Deadeye", type:"on-hit",
     effect:"Deals double damage for this turn."}
  ]},
  { name:"Lancer", units:[
    {id:"a3", atk:60, hp:120, cost:"1–2 attack", ability:"Impale", type:"on-hit",
     effect:"Deals 1/2 damage to each unit hit by this effect. hit the target and up to 2 blocks behind the unit. Each attack paid = 1 more block (max 2 blocks behind the attack target)."},
    {id:"b3", atk:60, hp:120, cost:"1 attack and 1 action", ability:"Side Sweep", type:"on-hit",
     effect:"Deals 1/2 damage to each unit hit by this effect. hit the target and 1 target to the left and right."}
  ]},
  { name:"Misc.", units:[
    {id:"4", atk:70, hp:150, cost:"1 movement and 2 action (1 time cost, cannot use free movement)", ability:"Charge", unit:"Rider", type:"activate > passive",
     effect:"Increases damage done this turn by 15 per 3 spaces moved."}
  ]}
];