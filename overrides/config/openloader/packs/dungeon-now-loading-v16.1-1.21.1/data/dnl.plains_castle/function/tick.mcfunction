#built using mc-build (https://github.com/mc-build/mc-build) - optimized

execute as @e[type=#dnl.plains_castle:mobs,tag=dnl.plains_castle] at @s run function dnl.plains_castle:as_mob
execute as @e[type=marker,tag=dnl.the_king] at @s run function dnl.plains_castle:the_king/marker
execute as @e[type=marker,tag=dnl.collector] at @s run function dnl.plains_castle:collector/determine_type
execute as @e[type=marker,tag=dnl.locked_chest] at @s run function dnl.plains_castle:locked_chest/determine_type
execute as @e[type=marker,tag=dnl.spawner_chest] at @s run function dnl.plains_castle:spawner_chest/determine_type
execute as @e[type=marker,tag=dnl.raid] at @s run function dnl.plains_castle:raid/determine_type
execute as @e[type=marker,tag=dnl.raid_mob_spawner] at @s run function dnl.plains_castle:raid_mob/determine_type
execute as @e[type=marker,tag=dnl.monolith] at @s run function dnl.plains_castle:monolith/determine_type
