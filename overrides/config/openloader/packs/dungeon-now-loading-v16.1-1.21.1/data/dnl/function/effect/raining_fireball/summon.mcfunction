scoreboard players set #dnl.lower_bound dnl.math 1
scoreboard players set #dnl.upper_bound dnl.math 2
function dnl:util/rng/range
execute if score #dnl.rng dnl.math matches 1 run summon small_fireball ~ ~10 ~ {Motion:[0.0d,-0.8d,0.0d],acceleration_power:0.1d}
execute if score #dnl.rng dnl.math matches 2 run summon fireball ~ ~10 ~ {ExplosionPower:3,Motion:[0.0d,-0.8d,0.0d],acceleration_power:0.1d}
