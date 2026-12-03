#built using mc-build (https://github.com/mc-build/mc-build)

tellraw @a[distance=..50] {"text":"无法召唤 Boss：世界中已加载的 Boss 数量超过 10 个。","color":"red"}
data modify entity @s DeathLootTable set value "minecraft:empty"
kill @s