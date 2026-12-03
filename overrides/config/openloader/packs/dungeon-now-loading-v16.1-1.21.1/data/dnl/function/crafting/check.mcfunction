### Tags ###
# For Crafter
# - dnl.crafter
# - dnl.(item to craft)
#
# For Materials
# - dnl.material
# - dnl.(material item)
#
# - dnl.material.used (if the material is used)

execute as @e[type=minecraft:item_frame,tag=dnl.crafter] at @s run function dnl:crafting/tick_crafter
