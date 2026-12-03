
### Sleeping State Guardian Ghast ###
summon minecraft:ghast ~ ~ ~ {Health:1000f,Invulnerable:1b,NoAI:1b,Silent:1b,PersistenceRequired:1b,ExplosionPower:3,Tags:['dnl.mob','dnl.guardian_ghast','dnl.main','dnl.yellow','dnl.sleeping'],CustomName:'{"text":"Guardian Ghast","color":"white","italic":false}',CustomNameVisible:0b,attributes:[{id:"minecraft:generic.max_health",base:1000}]}
data merge entity @e[type=minecraft:ghast,tag=dnl.sleeping,tag=dnl.yellow,limit=1,sort=nearest] {Health:1000f}
effect give @e[type=minecraft:ghast,tag=dnl.main,tag=dnl.yellow,distance=..3,limit=1,sort=nearest] minecraft:resistance infinite 5 true

### Tag Change ###
tag @s add dnl.mob
tag @s add dnl.guardian_ghast
tag @s add dnl.platform

tag @s add dnl.used
