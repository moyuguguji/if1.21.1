scoreboard objectives add dist dummy
scoreboard objectives add math dummy

# Clean up legacy erroneously forceloaded chunk from older versions
forceload remove 433879 433879

scoreboard players reset * dist

scoreboard objectives add constant dummy
scoreboard players set #2 constant 2
scoreboard players set #lcg constant 1103515245

execute unless score #lcg math matches ..0 unless score #lcg math matches 1.. run function rng:uuid_reset
