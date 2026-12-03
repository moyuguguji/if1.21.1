
### Set teleport destination around arena core ###
summon minecraft:marker ~ ~ ~ {Tags:["dnl.guardian_ghast","dnl.teleporter"]}
spreadplayers ~ ~ 3 20 true @e[type=minecraft:marker,tag=dnl.guardian_ghast,tag=dnl.teleporter]

### Playsound and Particle Effects ###
execute at @s run playsound minecraft:entity.enderman.teleport ambient @a ~ ~ ~ 16 1.5
execute at @s run particle minecraft:flash ~ ~ ~ 0 0 0 0.01 1 force

### Random Height Above Arena (relative Y so it works at ANY structure altitude!) ###
scoreboard players set in math 1
scoreboard players set in1 math 4
function rng:range_lcg

execute if score out math matches 1 at @e[type=minecraft:marker,tag=dnl.guardian_ghast,tag=dnl.teleporter,limit=1] run tp @s ~ ~10 ~
execute if score out math matches 2 at @e[type=minecraft:marker,tag=dnl.guardian_ghast,tag=dnl.teleporter,limit=1] run tp @s ~ ~15 ~
execute if score out math matches 3 at @e[type=minecraft:marker,tag=dnl.guardian_ghast,tag=dnl.teleporter,limit=1] run tp @s ~ ~20 ~
execute if score out math matches 4 at @e[type=minecraft:marker,tag=dnl.guardian_ghast,tag=dnl.teleporter,limit=1] run tp @s ~ ~25 ~

kill @e[type=minecraft:marker,tag=dnl.guardian_ghast,tag=dnl.teleporter]
