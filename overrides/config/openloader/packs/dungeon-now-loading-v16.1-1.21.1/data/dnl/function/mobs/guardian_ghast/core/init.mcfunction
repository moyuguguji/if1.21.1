
### Bossbar ###
bossbar add dnl:guardian_ghast {"text":"▪ ☠ ","color":"#FFAA00","italic":false,"extra":[{"text":"悲恸姐妹","color":"aqua"},{"text":" ☠ ▪","color":"#FFAA00"}]}
bossbar set dnl:guardian_ghast color purple
bossbar set dnl:guardian_ghast players @a[distance=..80]
bossbar set dnl:guardian_ghast max 12
bossbar set dnl:guardian_ghast value 12
bossbar set dnl:guardian_ghast style notched_12
bossbar set dnl:guardian_ghast visible false

### Scoreboards ###
scoreboard players set @s dnl.phase 1
scoreboard players set @s dnl.health 12
scoreboard players set @s dnl.variable 0

tag @s add dnl.init.core
