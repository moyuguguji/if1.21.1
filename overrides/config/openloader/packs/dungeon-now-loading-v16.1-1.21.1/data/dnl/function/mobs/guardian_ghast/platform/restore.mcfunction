
### Restore Island ###
execute if entity @s[tag=dnl.blue] run place template dnl:temple_of_tears/restore/ghast_blue ~-10 ~-12 ~-6
execute if entity @s[tag=dnl.red] run place template dnl:temple_of_tears/restore/ghast_red ~-6 ~-12 ~-10
execute if entity @s[tag=dnl.yellow] run place template dnl:temple_of_tears/restore/ghast_yellow ~-6 ~-12 ~-6

tag @s remove dnl.restore
