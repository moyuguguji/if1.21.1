
summon minecraft:marker ~ ~ ~ {Tags:["dnl.meteor_fireball_spawner"]}
execute at @a[distance=..80,limit=1,sort=random] run spreadplayers ~ ~ 1 10 true @e[type=minecraft:marker,tag=dnl.meteor_fireball_spawner]
execute as @e[type=minecraft:marker,tag=dnl.meteor_fireball_spawner] at @s run function dnl:mobs/guardian_ghast/ability/red/fireball_type
kill @e[type=minecraft:marker,tag=dnl.meteor_fireball_spawner]
