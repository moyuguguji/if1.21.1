
### Phase 1: Long Stun until all 3 Ghasts are stunned ###
execute if score @s dnl.phase matches ..1 run particle minecraft:reverse_portal ~ ~ ~ 3 3 3 0.01 20 force
execute if score @s dnl.phase matches ..1 run particle minecraft:soul ~ ~ ~ 3 3 3 0.01 10 force

### Phase 2+: Timed Stun Recovery (160 ticks = 8s) ###
execute if score @s dnl.phase matches 2.. run function dnl:mobs/guardian_ghast/state/stunned/recovery
