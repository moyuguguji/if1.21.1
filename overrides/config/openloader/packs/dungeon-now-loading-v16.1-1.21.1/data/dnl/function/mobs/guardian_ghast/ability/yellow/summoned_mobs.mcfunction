
scoreboard players set in math 1
scoreboard players set in1 math 12
function rng:range_lcg

execute if score out math matches 1 at @s run summon minecraft:creeper ~ ~ ~ {DeathLootTable:"minecraft:empty",powered:1b,Tags:["dnl.guardian_ghast.minion"]}
execute if score out math matches 2 at @s run summon minecraft:witch ~ ~ ~ {DeathLootTable:"minecraft:empty",Tags:["dnl.guardian_ghast.minion"]}
execute if score out math matches 3 at @s run summon minecraft:skeleton ~ ~ ~ {DeathLootTable:"minecraft:empty",Tags:["dnl.guardian_ghast.minion"],HandItems:[{id:"minecraft:bow",count:1,components:{"minecraft:enchantments":{"minecraft:power":5,"minecraft:vanishing_curse":1}}},{}],HandDropChances:[0.0f,0.0f],ArmorItems:[{},{},{},{id:"minecraft:iron_helmet",count:1,components:{"minecraft:enchantments":{"minecraft:blast_protection":5,"minecraft:vanishing_curse":1}}}],ArmorDropChances:[0.0f,0.0f,0.0f,0.0f]}
execute if score out math matches 4 at @s run summon minecraft:skeleton ~ ~ ~ {DeathLootTable:"minecraft:empty",Tags:["dnl.guardian_ghast.minion"],HandItems:[{id:"minecraft:iron_sword",count:1,components:{"minecraft:enchantments":{"minecraft:sharpness":5,"minecraft:vanishing_curse":1}}},{}],HandDropChances:[0.0f,0.0f],ArmorItems:[{},{},{},{id:"minecraft:iron_helmet",count:1,components:{"minecraft:enchantments":{"minecraft:blast_protection":5,"minecraft:vanishing_curse":1}}}],ArmorDropChances:[0.0f,0.0f,0.0f,0.0f]}
