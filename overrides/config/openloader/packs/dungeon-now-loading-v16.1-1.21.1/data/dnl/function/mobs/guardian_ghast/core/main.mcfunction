### Run init function ###
execute as @s[tag=!dnl.init.core] run function dnl:mobs/guardian_ghast/core/init

### Inactive (Waiting for Seal Break) ###
execute as @s[tag=!dnl.broken_seal] run function dnl:mobs/guardian_ghast/core/passive/unbroken

### Ghast State Transitions (handled by core) ###
execute as @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,tag=dnl.transition.awoken,distance=..100] at @s run function dnl:mobs/guardian_ghast/state/awoken/transition
execute as @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,tag=dnl.transition.sleeping,distance=..100] at @s run function dnl:mobs/guardian_ghast/state/sleeping/transition
execute as @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,tag=dnl.transition.stunned,distance=..100] at @s run function dnl:mobs/guardian_ghast/state/stunned/transition

### Bossbar ###
execute store result bossbar dnl:guardian_ghast value run scoreboard players get @s dnl.health
execute if entity @s[tag=dnl.broken_seal] run bossbar set dnl:guardian_ghast players @a[distance=..80]

### Stop here if seal not broken or no player nearby ###
execute unless entity @s[tag=dnl.broken_seal] run return 0
execute unless entity @a[distance=..96] run return 0

### Music ###
execute as @s[tag=dnl.music.temple_of_tears.boss] run function dnl:mobs/guardian_ghast/core/music

### Fireball Cleanup ###
execute as @e[type=minecraft:fireball,distance=..120] run function dnl:mobs/guardian_ghast/optimization/fireball

### Phase 1: Stun all 3 Guardian Ghasts (health drops 4 per ghast) ###
execute store result score @s[scores={dnl.phase=1}] dnl.variable if entity @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,tag=dnl.stunned,distance=..100]
execute as @s[scores={dnl.phase=1,dnl.variable=3..}] run function dnl:mobs/guardian_ghast/core/phase/transition/2
execute as @s[scores={dnl.phase=12}] run function dnl:mobs/guardian_ghast/core/phase/transition/2

### Phase 2: First 12 Pillars of Relic appear ###
execute as @s[scores={dnl.phase=2,dnl.variable=3..}] run function dnl:mobs/guardian_ghast/core/phase/transition/3

### Phase 3: 1 Ghast attacks (3..6 pillars destroyed) ###
execute as @s[scores={dnl.phase=3}] run function dnl:mobs/guardian_ghast/core/phase/effect/3
execute as @s[scores={dnl.phase=3,dnl.variable=7..}] run function dnl:mobs/guardian_ghast/core/phase/transition/4

### Phase 4: 2 Ghasts attack (7..12 pillars destroyed) ###
execute as @s[scores={dnl.phase=4}] run function dnl:mobs/guardian_ghast/core/phase/effect/4
execute as @s[scores={dnl.phase=4,dnl.variable=12..}] run function dnl:mobs/guardian_ghast/core/phase/transition/5
execute as @s[scores={dnl.phase=4,dnl.health=..0}] run function dnl:mobs/guardian_ghast/core/phase/transition/5
execute as @s[scores={dnl.phase=45}] run function dnl:mobs/guardian_ghast/core/phase/transition/5

### Phase 5: Second 12 Pillars + Special Relic Abilities (1 attacker, health 7..12) ###
execute as @s[scores={dnl.phase=5}] run function dnl:mobs/guardian_ghast/core/phase/effect/5
execute as @s[scores={dnl.phase=5,dnl.health=..6}] run function dnl:mobs/guardian_ghast/core/phase/transition/6

### Phase 6: 2 Attackers (health 4..6) ###
execute as @s[scores={dnl.phase=6}] run function dnl:mobs/guardian_ghast/core/phase/effect/6
execute as @s[scores={dnl.phase=6,dnl.health=..3}] run function dnl:mobs/guardian_ghast/core/phase/transition/7

### Phase 7: 3 Attackers (health 1..3) ###
execute as @s[scores={dnl.phase=7}] run function dnl:mobs/guardian_ghast/core/phase/effect/7

### Victory (only during active Phase 5..7, not during transition 12/45) ###
execute as @s[scores={dnl.phase=5..7,dnl.health=..0}] run function dnl:mobs/guardian_ghast/core/phase/transition/end
