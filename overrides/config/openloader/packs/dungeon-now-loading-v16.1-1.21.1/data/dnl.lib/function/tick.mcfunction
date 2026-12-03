#built using mc-build (https://github.com/mc-build/mc-build) - optimized

execute as @e[type=marker,tag=dnl.spawner] at @s run function dnl.lib:spawner/determine_type
execute as @e[type=marker,tag=dnl.raid_mob_spawner] at @s run function dnl.lib:raid_mob/determine_type
execute as @e[type=marker,tag=marker_killer] at @s run function dnl.lib:__generated__/execute/21
execute as @a at @s run function dnl.lib:as_player
execute as @e[type=item,tag=!dnl.lib.item_checked] at @s run function dnl.lib:as_item
