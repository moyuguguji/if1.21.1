
### NBT Change (freeze & silence stunned Ghast, preserving max_health) ###
data merge entity @s {Invulnerable:1b,NoAI:1b,Silent:1b,CustomNameVisible:0b,CustomName:'{"text":"Guardian Ghast","italic":false}'}

### Reset Stun Counters ###
scoreboard players reset @s dnl.variable
scoreboard players reset @s dnl.timer
scoreboard players reset @s dnl.clock

### Sound Effects ###
playsound minecraft:entity.wither.hurt ambient @a ~ ~ ~ 64 0.1

### Tag Change ###
tag @s remove dnl.transition.stunned
tag @s remove dnl.sleeping
tag @s remove dnl.awoken
tag @s remove dnl.attacker
tag @s remove dnl.ability
tag @s remove dnl.ability.ground
tag @s remove dnl.ability.air
tag @s add dnl.stunned
