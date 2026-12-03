scoreboard players set in math 1
scoreboard players set in1 math 3
function rng:range_lcg

execute if score out math matches 1..2 run data merge entity @s {damage:20.0d,Tags:["dnl.olympus_arrow"],Fire:100,PierceLevel:1b,item:{id:"minecraft:tipped_arrow",count:1,components:{"minecraft:potion_contents":{custom_effects:[{id:"minecraft:jump_boost",amplifier:0b,duration:1}]}}}}
execute if score out math matches 3 run data merge entity @s {damage:20.0d,Tags:["dnl.olympus_arrow"]}
