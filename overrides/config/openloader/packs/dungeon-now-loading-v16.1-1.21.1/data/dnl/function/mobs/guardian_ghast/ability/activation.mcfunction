
### Teleport Above Nearby Player (relative Y) ###
execute if score @s dnl.clock matches 175 at @a[distance=..80,limit=1,sort=random] run tp @s ~ ~30 ~

### Particle and Sound Effects ###
execute if score @s dnl.clock matches 175 run playsound minecraft:entity.ghast.warn ambient @a ~ ~ ~ 64 0.8
execute if score @s dnl.clock matches 175 run playsound minecraft:entity.lightning_bolt.thunder ambient @a ~ ~ ~ 64 1

execute if score @s dnl.clock matches 175.. if entity @s[tag=dnl.red] run function dnl:mobs/guardian_ghast/ability/red/effect
execute if score @s dnl.clock matches 175.. if entity @s[tag=dnl.blue] run function dnl:mobs/guardian_ghast/ability/blue/effect
execute if score @s dnl.clock matches 175.. if entity @s[tag=dnl.yellow] run function dnl:mobs/guardian_ghast/ability/yellow/effect
