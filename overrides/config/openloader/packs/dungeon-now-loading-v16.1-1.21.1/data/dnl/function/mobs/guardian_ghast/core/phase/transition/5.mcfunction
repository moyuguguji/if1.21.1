### Timer ###
scoreboard players add @s dnl.timer 1

### At Tick 1: Lock Transition State, Retreat Attackers, Long-Stun Ghasts, Reset Counters & Summon 2nd Wave of 12 Pillars ###
execute if score @s dnl.timer matches 1 run scoreboard players set @s dnl.phase 45
execute if score @s dnl.timer matches 1 run scoreboard players set @s dnl.health 12
execute if score @s dnl.timer matches 1 run scoreboard players set @s dnl.variable 0
execute if score @s dnl.timer matches 1 as @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,tag=dnl.attacker,distance=..100] at @s run function dnl:mobs/guardian_ghast/ability/retreat
execute if score @s dnl.timer matches 1 run scoreboard players set @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..100] dnl.phase 0
execute if score @s dnl.timer matches 1 run tag @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,tag=dnl.awoken,distance=..100] add dnl.transition.stunned
execute if score @s dnl.timer matches 1 run tag @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.platform,distance=..80] add dnl.generate.pillar_of_relic
execute if score @s dnl.timer matches 1 run tag @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.platform,distance=..80] add dnl.tops

### At Tick 210: Re-awaken Ghasts & Start Phase 5 (preserving any early pillar damage!) ###
execute if score @s dnl.timer matches 210 run tag @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..100] add dnl.transition.awoken
execute if score @s dnl.timer matches 210 run scoreboard players set @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,distance=..100] dnl.phase 5
execute if score @s dnl.timer matches 210 run scoreboard players set @s dnl.clock 300
execute if score @s dnl.timer matches 210 run scoreboard players set @s dnl.phase 5
scoreboard players reset @s[scores={dnl.timer=210..}] dnl.subvariable
scoreboard players reset @s[scores={dnl.timer=210..}] dnl.timer
