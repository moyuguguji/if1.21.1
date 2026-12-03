#built using mc-build (https://github.com/mc-build/mc-build)

setblock ~ ~ ~ chest[type=single]{Lock:"Plains Castle Key§r",LootTable:"dnl.lib:locked_chest"} replace
playsound minecraft:entity.experience_orb.pickup master @a[distance=..10] ~ ~ ~ 1 0.5 0
tellraw @a[distance=..10] {"text":"● 你无法挖掘此方块","color":"red","italic":false}
kill @e[type=minecraft:item,distance=..2,nbt={Item:{id:"minecraft:chest"},Age:0s},sort=nearest,limit=1]