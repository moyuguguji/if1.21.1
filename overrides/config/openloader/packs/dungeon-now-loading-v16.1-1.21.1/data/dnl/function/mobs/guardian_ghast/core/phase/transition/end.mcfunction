
bossbar remove dnl:guardian_ghast

### Place Reward Pedestal cleanly using 1.21 /place template ###
place template dnl:temple_of_tears/reward ~-2 ~-4 ~-2

advancement grant @a[distance=..200] only dnl:story/structures/temple_of_tears/sisters_of_sorrow
stopsound @a[distance=..200] voice dnl:ruddymuddyclod.meirah

weather clear

kill @e[tag=dnl.guardian_ghast.minion,distance=..120]
kill @e[tag=dnl.guardian_ghast,distance=..120]
