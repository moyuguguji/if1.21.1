
### Particle ###
particle minecraft:enchant ~ ~2.3 ~ 0.1 0 0.1 100 20 force

### Sound ###
playsound minecraft:ambient.cave ambient @a ~ ~ ~ 16 0.1
playsound minecraft:block.glass.break ambient @a ~ ~ ~ 16 0.1
playsound minecraft:block.enchantment_table.use ambient @a ~ ~ ~ 16 0.5

### Weather Effect ###
weather thunder 1000000

### Init Core & Bossbar ###
execute as @s[tag=!dnl.init.core] run function dnl:mobs/guardian_ghast/core/init
bossbar set dnl:guardian_ghast visible true

### Scoreboard ###
scoreboard players set @s dnl.phase 1
scoreboard players set @s dnl.health 12
scoreboard players set @s dnl.variable 0
scoreboard players set @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..80] dnl.phase 1
scoreboard players set @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..80] dnl.health 12

### Awaken All Guardian Ghasts via proper transition ###
tag @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..80] add dnl.transition.awoken
tag @s add dnl.broken_seal
