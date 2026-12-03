
### NBT & Attribute Change (preserves max_health:1000) ###
execute if entity @s[tag=dnl.red] run data merge entity @s {Invulnerable:0b,ExplosionPower:3,NoAI:0b,Silent:0b,CustomNameVisible:0b,CustomName:'{"text":"Guardian Ghast R","italic":false}'}
execute if entity @s[tag=dnl.yellow] run data merge entity @s {Invulnerable:0b,ExplosionPower:3,NoAI:0b,Silent:0b,CustomNameVisible:0b,CustomName:'{"text":"Guardian Ghast Y","italic":false}'}
execute if entity @s[tag=dnl.blue] run data merge entity @s {Invulnerable:0b,ExplosionPower:3,NoAI:0b,Silent:0b,CustomNameVisible:0b,CustomName:'{"text":"Guardian Ghast B","italic":false}'}
attribute @s minecraft:generic.follow_range base set 64

### Reset Stun Health & Timer ###
scoreboard players set @s dnl.health 12
scoreboard players reset @s dnl.timer
scoreboard players reset @s dnl.variable

### Tag Change ###
tag @s remove dnl.transition.awoken
tag @s remove dnl.sleeping
tag @s remove dnl.sleep
tag @s remove dnl.stunned
tag @s remove dnl.invulnerable
tag @s add dnl.awoken
