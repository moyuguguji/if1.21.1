
### Determine Stun Damage (based on upstream hurt.mcfunction) ###
scoreboard players set #dnl.ghast_dmg dnl.variable 1
execute if entity @s[advancements={dnl:mobs/guardian_ghast/hurt={not_projectile=true}}] run scoreboard players set #dnl.ghast_dmg dnl.variable 1
execute if entity @s[advancements={dnl:mobs/guardian_ghast/hurt={by_arrow=true}}] run scoreboard players set #dnl.ghast_dmg dnl.variable 4
execute if entity @s[advancements={dnl:mobs/guardian_ghast/hurt={by_trident=true}}] run scoreboard players set #dnl.ghast_dmg dnl.variable 8
execute if entity @s[advancements={dnl:mobs/guardian_ghast/hurt={by_firework=true}}] run scoreboard players set #dnl.ghast_dmg dnl.variable 12
execute if entity @s[advancements={dnl:mobs/guardian_ghast/hurt={by_fireball=true}}] run scoreboard players set #dnl.ghast_dmg dnl.variable 12

### Revoke Advancement ###
advancement revoke @s only dnl:mobs/guardian_ghast/hurt

### Apply Damage to Hit Awoken Guardian Ghast ###
execute as @e[type=minecraft:ghast,tag=dnl.guardian_ghast,tag=dnl.main,tag=dnl.awoken,nbt={HurtTime:10s}] at @s run function dnl:mobs/guardian_ghast/health_calculation
