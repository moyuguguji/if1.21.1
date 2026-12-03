
summon minecraft:marker ~ ~ ~ {Tags:["dnl.hail_spawner"]}
execute at @a[distance=..80,limit=1,sort=random] run spreadplayers ~ ~ 1 10 true @e[type=minecraft:marker,tag=dnl.hail_spawner]
execute at @e[type=minecraft:marker,tag=dnl.hail_spawner] run summon minecraft:snowball ~ ~30 ~ {Tags:["dnl.mob","dnl.guardian_ghast","dnl.projectile","dnl.hail"],Item:{id:"minecraft:blue_ice",count:1}}
kill @e[type=minecraft:marker,tag=dnl.hail_spawner]
