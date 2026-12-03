
### Ensure stun health is initialized ###
execute unless score @s dnl.health matches 1.. run scoreboard players set @s dnl.health 12

### Subtract Stun Damage ###
scoreboard players operation @s dnl.health -= #dnl.ghast_dmg dnl.variable

### Trigger Stun When Stun Health Reaches 0 ###
execute if score @s dnl.health matches ..0 if entity @s[tag=dnl.attacker] run function dnl:mobs/guardian_ghast/ability/retreat
execute if score @s dnl.health matches ..0 if score @s dnl.phase matches ..1 run scoreboard players remove @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.core,distance=..100,limit=1,sort=nearest] dnl.health 4
execute if score @s dnl.health matches ..0 run function dnl:mobs/guardian_ghast/state/awoken/change_state
