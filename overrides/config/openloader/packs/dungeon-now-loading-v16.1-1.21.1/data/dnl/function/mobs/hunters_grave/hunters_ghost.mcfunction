execute as @s[type=skeleton,tag=dnl.hunters_ghost] store result score @s dnl.health run data get entity @s Health 1

execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=3.5..4,tag=!dnl.phase_change] run data merge entity @s {HandItems:[{id:"minecraft:stone_sword",count:1,components:{"minecraft:custom_name":'{"text":"猎人短刃","color":"gold","italic":false}',"minecraft:enchantments":{"minecraft:sharpness":3,"minecraft:knockback":2}}},{}]}
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=3.5..4,tag=!dnl.phase_change] run attribute @s minecraft:generic.movement_speed base set 0.3
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=4..4.5,tag=!dnl.phase_change] run data merge entity @s {HandItems:[{id:"minecraft:bow",count:1,components:{"minecraft:custom_name":'{"text":"猎人之弓","color":"gold","italic":false}',"minecraft:enchantments":{"minecraft:power":3}}},{}],active_effects:[{id:"minecraft:blindness",amplifier:0,duration:32766}]}
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=4..4.5,tag=!dnl.phase_change] run attribute @s minecraft:generic.movement_speed base set 0.25

tag @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,tag=!dnl.phase_change,scores={dnl.health=..100}] add dnl.phase_change
execute at @a run scoreboard players add @s[type=skeleton,tag=dnl.hunters_ghost,tag=dnl.phase_change,distance=..16] dnl.variable 1

execute if entity @s[tag=dnl.phase_change,nbt={HurtTime:10s}] at @s run playsound entity.enderman.teleport ambient @a[distance=..16] ~ ~ ~ 1.0 2 1
execute if entity @s[tag=dnl.phase_change,scores={dnl.variable=100}] at @s run playsound entity.enderman.teleport ambient @a[distance=..16] ~ ~ ~ 1.0 2 1
execute at @a run spreadplayers ~ ~ 1 4 false @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=..16,tag=dnl.phase_change,nbt={HurtTime:10s}]
execute at @a run spreadplayers ~ ~ 1 4 false @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=..16,tag=dnl.phase_change,scores={dnl.variable=100}]
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=..3,tag=dnl.phase_change,nbt={HurtTime:10s}] run data merge entity @s {HandItems:[{id:"minecraft:stone_sword",count:1,components:{"minecraft:custom_name":'{"text":"猎人短刃","color":"gold","italic":false}',"minecraft:enchantments":{"minecraft:sharpness":3,"minecraft:knockback":2}}},{}]}
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=..3,tag=dnl.phase_change,nbt={HurtTime:10s}] run attribute @s minecraft:generic.movement_speed base set 0.4
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=3..,tag=dnl.phase_change,nbt={HurtTime:10s}] run data merge entity @s {HandItems:[{id:"minecraft:bow",count:1,components:{"minecraft:custom_name":'{"text":"猎人之弓","color":"gold","italic":false}',"minecraft:enchantments":{"minecraft:power":3}}},{}],active_effects:[{id:"minecraft:blindness",amplifier:0,duration:32766}]}
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=3..,tag=dnl.phase_change,nbt={HurtTime:10s}] run attribute @s minecraft:generic.movement_speed base set 0.5

execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=..3,tag=dnl.phase_change,scores={dnl.variable=100}] run data merge entity @s {HandItems:[{id:"minecraft:stone_sword",count:1,components:{"minecraft:custom_name":'{"text":"猎人短刃","color":"gold","italic":false}',"minecraft:enchantments":{"minecraft:sharpness":3,"minecraft:knockback":2}}},{}]}
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=..3,tag=dnl.phase_change,scores={dnl.variable=100}] run attribute @s minecraft:generic.movement_speed base set 0.4
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=3..,tag=dnl.phase_change,scores={dnl.variable=100}] run data merge entity @s {HandItems:[{id:"minecraft:bow",count:1,components:{"minecraft:custom_name":'{"text":"猎人之弓","color":"gold","italic":false}',"minecraft:enchantments":{"minecraft:power":3}}},{}],active_effects:[{id:"minecraft:blindness",amplifier:0,duration:32766}]}
execute at @a if entity @s[type=minecraft:skeleton,tag=dnl.hunters_ghost,distance=3..,tag=dnl.phase_change,scores={dnl.variable=100}] run attribute @s minecraft:generic.movement_speed base set 0.5
execute at @s[tag=dnl.phase_change,scores={dnl.health=..12}] run particle minecraft:soul ~ ~1 ~ 0.3 0.5 0.3 0.01 1
execute at @s if block ~ ~-1 ~ minecraft:air run data merge entity @s[tag=dnl.phase_change,scores={dnl.health=..100}] {FallDistance:0.0f}

scoreboard players set @s[type=skeleton,tag=dnl.hunters_ghost,tag=dnl.phase_change,scores={dnl.variable=100}] dnl.variable 0
