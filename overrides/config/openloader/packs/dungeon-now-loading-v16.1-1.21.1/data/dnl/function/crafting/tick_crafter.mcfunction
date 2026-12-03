execute if data entity @s Item.id run function dnl:crafting/list
execute unless data entity @s Item.id run data merge entity @s {Invulnerable:1b}
particle minecraft:enchant ~ ~0.9 ~ 0.1 0 0.1 1 2 normal
