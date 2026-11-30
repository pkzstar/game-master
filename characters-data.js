// characters-data.js
// Edit this list to change or add characters. Each unit: id, atk, hp, cost, ability, type, effect (optional: unit name)
const GROUPS = [
  { name:"Ninja", units:[
    {id:"a2", atk:30, hp:90, cost:"3 movement", ability:"Flicker Strike", type:"On-hit",
     effect:"Can land on opposite side of an enemy after an attack."},
     {id:"b1", atk:20, hp:50, cost:"1 attack", ability:"poison blade", type:"On-hit",
     effect:"deals 10 dmg at the start of enemy turn for 2 turns\n (stackable)"},
    {id:"c2", atk:30, hp:80, cost:"3 action (1 time cost)", ability:"Quickstep",  type:"activate > passive",
     effect:"This unit can move 3 spaces for 1 movement."},
          {id:"d1", atk:20, hp:50, cost:"1 action", ability:"thief", type:"On-hit",
     effect:"steal 1 resource from the other player (movement, attack, shield, action)"},
               {id:"e3", atk:50, hp:90, cost:"weave: none, assassinate: 4 movement", ability:"Weave", type:"weave: passive", type2: "assassinate: activate",
     effect:"weave: Does not use a movement resource when passing through a tile with an ally unit. \n\n assassinate: this unit can move through 1 enemy unit \n (use movement normally, can only go through 1 enemy unit per turn)"},
  ]},
  { name:"Swordsman", units:[
    {id:"a3", atk:60, hp:120, cost:"1 attack or 1 action", ability:"Magic Blade",  type:"activate",
     effect:"Can attack up to 2 units away but only 1 unit, lasts till end of turn."},
    {id:"b2", atk:30, hp:120, cost:"Consumes 1 action", ability:"Counter",  type:"On-receiving-hit",
     effect:"Deals 1/4 of the damage taken from this attack \n(can only counter adjacent tiles)"},
    {id:"c1", atk:20, hp:50, cost:"none", ability:"Dual Wield",  type:"Passive",
     effect:"Can attack twice per turn."}
  ]},
  { name:"Berserker", units:[
    {id:"a4", atk:80, hp:140, cost:"Pay half current health", ability:"Blood Thirst", type:"On-hit",
     effect:"This unit deals 40 more damage this turn."},
       {id:"b3", atk:60, hp:70, cost:"1 Attack OR 1 Action", ability:"anchor", type:"On-hit",
     effect:"This unit deals 20 more damage this turn if this unit does not move before attacking."},
  ]},
  { name:"Tank", units:[
    {id:"a3", atk:20, hp:150, cost:"2 action or 4 defend", ability:"Sturdy Armor",  type:"On-receiving-hit",
     effect:"Reduces damage this unit takes by 1/2. This ability cannot be used with defend."},
    {id:"b2", atk:20, hp:150, cost:"2 movement, 1 action (1 time use, cannot use free movement)", ability:"Undying",  type:"On-receiving-hit",
     effect:"Upon taking lethal damage, survives with 10 HP. Works once."},
    {id:"c4", atk:30, hp:200, cost:"4 action (1 time cost)", ability:"Regeneration",  type:"activate > passive", 
     effect:"This unit regains 10 HP at the start of each of its turns."},
    {id:"d4", atk:30, hp:250, cost:"1 action or 2 defend", ability:"Martyr",  type:"On-ally-receiving-hit",
     effect:"Takes the damage adjacent allies would have taken. \n (this may be used with the game master) \n (this unit cannot defend this attack)"}
  ]},
  { name:"Mage", note:"Cleric", note:"Can only attack 2 spaces away", units:[
    {id:"a1", atk:10, hp:60, cost:"Heal: 2 action, Resurrect: 8 action", ability:"Heal / Resurrect", type:"activate",
     effect:"Heal: restores 1/4 of a unit’s max HP.\n\n Resurrect: re-summons one of your units to a space you own within 5 spaces of your game master."},
    {id:"b3", atk:30, hp:90, cost:"2 action, 2 movement, 1 attack", ability:"Magic Blast", type:"activate",
     effect:"Deals 1/2 of the target’s max HP \n(target must be 5 spaces away)."},
    {id:"d4", atk:50, hp:140, cost:" Astral Beam: 4 action, 2 movement, 1 attack, Teleport: 3 action, 3 movement", ability:"Astral Beam/Teleport", type:"activate",
     effect:"Astral Beam: Deals 100 dmg \n(target must be 5 spaces away). \n\n Teleport: swap locations with an allied unit"}
  ]}, 
    { name:"Shaman", units:[
    {id:"a1", atk:20, hp:60, cost:"1 Action", ability:"Dispel", type:"activate",
     effect:"Disable enemies ability for the rest of the turn. \n (this hits only 2 tiles away)"},
    {id:"b2", atk:40, hp:60, cost:"2 Action, 2 Defense, 1 Movement", ability:"Egress", type:"activate > passive",
     effect:"Warp back to an adjacent tile to your game master square. Cannot warp if unit occupies the square."},
    {id:"c3", atk:40, hp:100, cost:"1 Action, 1 Defense (1 time cost)", ability:"Barrier", type:"activate",
     effect:"Have defense resources block 15 damage instead of 10 when this unit is attacked."}
  ]}, 
  { name:"Archer", note:"Can only attack 3 spaces away", units:[
    {id:"a2", atk:30, hp:40, cost:"none", ability:"finishing blow", type:"passive",
     effect:"This attack cannot be blocked"},
    {id:"b3", atk:50, hp:70, cost:"2 attack, 1 action", ability:"Deadeye", type:"on-hit",
     effect:"Deals double damage for this turn."},
    {id:"c1", atk:20, hp:10, cost:"none", ability:"close combat", type:"passive",
     effect:"This unit can attack 1 space away"},
  ]},
  { name:"Lancer", units:[
    {id:"a3", atk:60, hp:120, cost:"1–2 attack", ability:"Impale", type:"on-hit",
     effect:"Deals 1/2 damage to each additional unit hit by this effect. hit the target and up to 2 blocks behind the unit. \nEach attack paid = 1 more block \n(max 2 blocks behind the attack target)."},
    {id:"b3", atk:60, hp:120, cost:"1 attack and 1 action", ability:"Side Sweep", type:"on-hit",
     effect:"Deals 1/2 damage to each additional unit hit by this effect. hit the target and 1 target to the left and right."},
         {id:"c1", atk:20, hp:50, cost:"none", ability:"Parry", type:"on-receiving-hit",
     effect:"Force enemy unit to use 2 attack resources for this attack."}
  ]},
  { name:"Rider", units:[
    {id:"a4", atk:70, hp:150, cost:"1 movement and 2 action (1 time cost, cannot use free movement)", ability:"Charge", type:"activate > passive",
     effect:"Increases damage done this turn by 15 per 3 spaces moved."},
       {id:"b2", atk:30, hp:50, cost:"5 movement (1 time cost, cannot use free movement)", ability:"Full Throttle", type:"activate > passive",
     effect:"Gain 1 extra free movement each turn as long as this unit is alive \n (this cannot be saved till next turn)"},
       {id:"c2", atk:30, hp:50, cost:"2 move, 1 Action", ability:"Leap", type:"activate",
     effect:"cross a 1-wide gap in terrain \n (one gap per turn)"}
  ]}
];