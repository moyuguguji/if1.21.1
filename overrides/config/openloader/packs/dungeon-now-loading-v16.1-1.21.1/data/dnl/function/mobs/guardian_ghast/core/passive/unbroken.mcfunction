
### Particle ###
particle minecraft:enchant ~ ~3.8 ~ 0.1 0 0.1 1 3 normal
particle minecraft:falling_obsidian_tear ~ ~2 ~ 0.1 0 0.1 0.01 1 normal
particle minecraft:ash ~ ~2 ~ 0.1 0 0.1 0.01 3 normal

### Broken Seal Check ###
execute positioned ~ ~2 ~ unless entity @e[type=minecraft:item,nbt={Item:{components:{"minecraft:custom_data":{SealedRelic:1b}}}},distance=..1.5] run function dnl:mobs/guardian_ghast/core/passive/broken_seal
