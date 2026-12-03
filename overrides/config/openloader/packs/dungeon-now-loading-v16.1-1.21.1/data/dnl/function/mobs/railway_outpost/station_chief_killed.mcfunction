execute at @s as @e[type=minecraft:ravager,limit=1,sort=nearest,tag=station_chief_ravager] run data merge entity @s {Invulnerable:0b,Health:1f}
execute at @s as @e[type=minecraft:ravager,limit=1,sort=nearest,tag=station_chief_ravager] run attribute @s minecraft:generic.max_health base set 1
kill @s
