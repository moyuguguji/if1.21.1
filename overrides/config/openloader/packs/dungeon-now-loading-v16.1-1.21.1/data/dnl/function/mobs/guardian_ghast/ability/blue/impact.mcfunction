summon area_effect_cloud ~ ~ ~ {Particle:{type:"minecraft:soul_fire_flame"},Radius:2f,Duration:100,potion_contents:{custom_effects:[{id:"minecraft:slowness",amplifier:3b,duration:100},{id:"minecraft:mining_fatigue",amplifier:3b,duration:100},{id:"minecraft:instant_damage",amplifier:0b,duration:1},{id:"minecraft:weakness",amplifier:3b,duration:100}]}}
playsound minecraft:block.glass.break ambient @a ~ ~ ~ 5 1.5
kill @s
