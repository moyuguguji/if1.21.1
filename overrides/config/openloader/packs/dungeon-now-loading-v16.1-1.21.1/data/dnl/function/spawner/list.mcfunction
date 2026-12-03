### Instruction ###
# The area effect cloud has the following tags:
# - dnl.spawner
# - dnl.(entity)
#
# After used tags:
# - dnl.used

### Hivenest ###
execute as @s[tag=dnl.hivenest] run function dnl:spawner/hivenest/list

### Sinkhole ###
execute as @s[tag=dnl.sinkhole] run function dnl:spawner/sinkhole/list

### Hunter's Grave ###
execute as @s[tag=dnl.hunters_grave] run function dnl:spawner/hunters_grave/list

### Deep Oasis ###
execute as @s[tag=dnl.deep_oasis] run function dnl:spawner/deep_oasis/list

### Cleric Hideout ###

### Railway Outpost ###

### Watcher Camp ###

### Crawler's Lair ###
execute as @s[tag=dnl.crawlers_lair] run function dnl:spawner/crawlers_lair/list

### Gallery of Illusion ###

### Forgotten Field ###

### Temple of Tears ###
# Guardian Ghast
execute as @s[tag=dnl.guardian_ghast,tag=dnl.red] run function dnl:spawner/guardian_ghast/red
execute as @s[tag=dnl.guardian_ghast,tag=dnl.blue] run function dnl:spawner/guardian_ghast/blue
execute as @s[tag=dnl.guardian_ghast,tag=dnl.yellow] run function dnl:spawner/guardian_ghast/yellow
execute as @s[tag=dnl.sealed_relic,tag=dnl.sorrow] run function dnl:spawner/sealed_relic/sorrow
# Temple of Tears
execute as @s[tag=dnl.temple_of_tears] run function dnl:spawner/temple_of_tears/list

### Olympus ###
execute as @s[tag=dnl.olympus] run function dnl:spawner/olympus/list
