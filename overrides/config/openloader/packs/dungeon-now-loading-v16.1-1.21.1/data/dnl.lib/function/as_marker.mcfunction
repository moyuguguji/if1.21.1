#built using mc-build (https://github.com/mc-build/mc-build)

execute if entity @s[tag=dnl.spawner] run function dnl.lib:spawner/determine_type
execute if entity @s[tag=dnl.raid_mob_spawner] run function dnl.lib:raid_mob/determine_type
execute if entity @s[tag=marker_killer] run function dnl.lib:__generated__/execute/21
