
scoreboard players set in math 1
scoreboard players set in1 math 4
function rng:range_lcg

execute if score out math matches 1..2 at @s run summon minecraft:small_fireball ~ ~30 ~ {Motion:[0.0,-0.8,0.0],acceleration_power:0.1d,Tags:["dnl.mob","dnl.guardian_ghast","dnl.projectile","dnl.meteor_fireball"]}
execute if score out math matches 3..4 at @s run summon minecraft:fireball ~ ~30 ~ {ExplosionPower:3,Motion:[0.0,-0.8,0.0],acceleration_power:0.1d,Tags:["dnl.mob","dnl.guardian_ghast","dnl.projectile","dnl.meteor_fireball"]}
