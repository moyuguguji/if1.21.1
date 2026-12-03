scoreboard players set #dnl.lower_bound dnl.math 1
scoreboard players set #dnl.upper_bound dnl.math 12
function dnl:util/rng/range
execute if score #dnl.rng dnl.math matches 1 run summon minecraft:skeleton ~ ~ ~ {Tags:["dnl.mob","dnl.tick","dnl.frost_watcher_minion"]}
execute if score #dnl.rng dnl.math matches 2 run summon minecraft:stray ~ ~ ~ {Tags:["dnl.mob","dnl.tick","dnl.frost_watcher_minion"]}
execute if score #dnl.rng dnl.math matches 3 run summon minecraft:spider ~ ~ ~ {Tags:["dnl.mob","dnl.tick","dnl.frost_watcher_minion"]}
execute if score #dnl.rng dnl.math matches 4 run summon minecraft:skeleton ~ ~ ~ {Tags:["dnl.mob","dnl.tick","dnl.frost_watcher_minion"],HandItems:[{id:"minecraft:golden_hoe",count:1,components:{"minecraft:enchantments":{levels:{"minecraft:sharpness":5}}}},{}],HandDropChances:[0.0f,0.0f],ArmorItems:[{},{},{},{id:"minecraft:leather_helmet",count:1,components:{"minecraft:dyed_color":{rgb:15728397},"minecraft:unbreakable":{}}}],ArmorDropChances:[0.0f,0.0f,0.0f,0.0f]}
execute if score #dnl.rng dnl.math matches 5 run summon minecraft:skeleton ~ ~ ~ {Tags:["dnl.mob","dnl.tick","dnl.frost_watcher_minion"],HandItems:[{id:"minecraft:golden_sword",count:1,components:{"minecraft:enchantments":{levels:{"minecraft:sharpness":5}}}},{}],HandDropChances:[0.0f,0.0f],ArmorItems:[{},{},{},{id:"minecraft:jack_o_lantern",count:1}],ArmorDropChances:[0.0f,0.0f,0.0f,0.0f]}
execute if score #dnl.rng dnl.math matches 6 run summon minecraft:skeleton ~ ~ ~ {Tags:["dnl.mob","dnl.tick","dnl.frost_watcher_minion"],HandItems:[{id:"minecraft:iron_pickaxe",count:1,components:{"minecraft:unbreakable":{}}},{}],HandDropChances:[0.0f,0.0f],ArmorItems:[{},{},{},{id:"minecraft:chainmail_helmet",count:1,components:{"minecraft:unbreakable":{}}}],ArmorDropChances:[0.0f,0.0f,0.0f,0.0f]}
execute if score #dnl.rng dnl.math matches 1..6 run particle minecraft:cloud ~ ~ ~ 0.5 1 0.5 0.0000001 30
