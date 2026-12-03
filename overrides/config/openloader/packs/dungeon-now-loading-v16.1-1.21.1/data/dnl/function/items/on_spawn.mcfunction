### One-time classification for newly spawned ground items ###
execute if entity @s[nbt={Item:{components:{"minecraft:custom_data":{"dnl.alpha":1b}}}}] run tag @s add dnl.alpha_disc
execute if entity @s[nbt={Item:{components:{"minecraft:custom_data":{station_chief_killed:1b}}}}] run function dnl:mobs/railway_outpost/station_chief_killed
execute if entity @s[nbt={Item:{components:{"minecraft:custom_data":{frost_watcher_killed:1b}}}}] run function dnl:mobs/watcher_camp/frost_watcher_killed
tag @s add dnl.item_checked
