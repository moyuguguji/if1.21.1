### Timer ###
scoreboard players add @s dnl.timer 1

### At Tick 1: Lock Transition State, Reset Counters Before Pillars Spawn, Tag Platforms ONCE ###
execute if score @s dnl.timer matches 1 run scoreboard players set @s dnl.phase 12
execute if score @s dnl.timer matches 1 run scoreboard players set @s dnl.health 12
execute if score @s dnl.timer matches 1 run scoreboard players set @s dnl.variable 0
execute if score @s dnl.timer matches 1 run tag @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.platform,distance=..80] add dnl.generate.pillar_of_relic
execute if score @s dnl.timer matches 1 run tag @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.platform,distance=..80] add dnl.tops

### Start Boss Music ###
execute if score @s dnl.timer matches 20 run stopsound @a voice dnl:ruddymuddyclod.woodland_fountain
execute if score @s dnl.timer matches 20 run schedule function dnl:music/start 1d replace
execute if score @s dnl.timer matches 210 run playsound dnl:ruddymuddyclod.meirah voice @a[distance=..1050] ~ 1000 ~ 1000000 1 1
tag @s[scores={dnl.timer=210}] add dnl.music.temple_of_tears.boss

### Complete Transition & Awaken Ghasts (preserving any early pillar damage!) ###
execute if score @s dnl.timer matches 210 run tag @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..100] add dnl.transition.awoken
execute if score @s dnl.timer matches 210 run scoreboard players set @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..100] dnl.phase 2
execute if score @s dnl.timer matches 210 run scoreboard players set @s dnl.phase 2
execute if score @s dnl.timer matches 210 run bossbar set dnl:guardian_ghast visible true
scoreboard players reset @s[scores={dnl.timer=210..}] dnl.timer
