
### Timer ###
scoreboard players add @s dnl.clock 1

### Teleport Around Arena ###
execute if score @s dnl.clock matches 5 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport
execute if score @s dnl.clock matches 10 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport
execute if score @s dnl.clock matches 15 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport
execute if score @s dnl.clock matches 20 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport

execute if score @s dnl.clock matches 155 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport
execute if score @s dnl.clock matches 160 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport
execute if score @s dnl.clock matches 165 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport
execute if score @s dnl.clock matches 170 at @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,limit=1,sort=nearest] run function dnl:mobs/guardian_ghast/ability/teleport

### Relic Ability (Phase 5+) ###
execute if score @s dnl.clock matches 175 if score @s dnl.phase matches 5.. run function dnl:mobs/guardian_ghast/ability/chance
execute if score @s dnl.clock matches 175.. if entity @s[tag=dnl.ability.ground] run function dnl:mobs/guardian_ghast/ability/activation

### Retreat ###
execute if score @s dnl.clock matches 300.. run function dnl:mobs/guardian_ghast/ability/retreat
execute if entity @s[tag=dnl.stunned] run function dnl:mobs/guardian_ghast/ability/retreat
