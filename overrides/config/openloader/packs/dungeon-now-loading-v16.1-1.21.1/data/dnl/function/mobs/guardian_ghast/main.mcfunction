
### Init ###
execute as @s[tag=!dnl.init] run function dnl:mobs/guardian_ghast/init

### Permanent Resistance (matches upstream: boss is defeated via stun + Relic Pillars) ###
effect give @s minecraft:resistance 2 5 true

### Keep Non-Attacking Ghasts Tethered to Their Own Color Platform (no island reload spam!) ###
execute if entity @s[tag=!dnl.attacker,tag=dnl.red] unless entity @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.platform,tag=dnl.red,distance=..3] run tp @s @e[type=minecraft:area_effect_cloud,limit=1,sort=nearest,tag=dnl.guardian_ghast,tag=dnl.platform,tag=dnl.red]
execute if entity @s[tag=!dnl.attacker,tag=dnl.blue] unless entity @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.platform,tag=dnl.blue,distance=..3] run tp @s @e[type=minecraft:area_effect_cloud,limit=1,sort=nearest,tag=dnl.guardian_ghast,tag=dnl.platform,tag=dnl.blue]
execute if entity @s[tag=!dnl.attacker,tag=dnl.yellow] unless entity @e[type=minecraft:area_effect_cloud,tag=dnl.guardian_ghast,tag=dnl.platform,tag=dnl.yellow,distance=..3] run tp @s @e[type=minecraft:area_effect_cloud,limit=1,sort=nearest,tag=dnl.guardian_ghast,tag=dnl.platform,tag=dnl.yellow]

### State Transition ###
execute as @s[tag=dnl.transition.sleeping] run function dnl:mobs/guardian_ghast/state/sleeping/transition
execute as @s[tag=dnl.transition.awoken] run function dnl:mobs/guardian_ghast/state/awoken/transition
execute as @s[tag=dnl.transition.stunned] run function dnl:mobs/guardian_ghast/state/stunned/transition

### State Effects ###
execute as @s[tag=dnl.awoken] run function dnl:mobs/guardian_ghast/state/awoken/effect
execute as @s[tag=dnl.stunned] run function dnl:mobs/guardian_ghast/state/stunned/effect

### Color Halo Particles (when awoken) ###
execute if entity @s[tag=dnl.awoken,tag=dnl.red] run function dnl:mobs/guardian_ghast/particle/red
execute if entity @s[tag=dnl.awoken,tag=dnl.blue] run function dnl:mobs/guardian_ghast/particle/blue
execute if entity @s[tag=dnl.awoken,tag=dnl.yellow] run function dnl:mobs/guardian_ghast/particle/yellow

### Relic Ability ###
execute as @s[tag=dnl.attacker] run function dnl:mobs/guardian_ghast/ability/start
