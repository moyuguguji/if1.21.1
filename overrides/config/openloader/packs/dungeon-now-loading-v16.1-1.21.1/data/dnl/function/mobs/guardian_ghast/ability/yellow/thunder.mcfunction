
summon minecraft:marker ~ ~ ~ {Tags:["dnl.thunder_spawner"]}
execute at @a[distance=..80,limit=1,sort=random] run spreadplayers ~ ~ 1 10 true @e[type=minecraft:marker,tag=dnl.thunder_spawner]
execute at @e[type=minecraft:marker,tag=dnl.thunder_spawner] run summon minecraft:lightning_bolt ~ ~ ~
execute at @e[type=minecraft:marker,tag=dnl.thunder_spawner] if entity @a[distance=..10] run function dnl:mobs/guardian_ghast/ability/yellow/summoned_mobs
kill @e[type=minecraft:marker,tag=dnl.thunder_spawner]
