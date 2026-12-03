execute in minecraft:overworld store success score dnl.generation_check dnl.success run locate structure dnl:hivenest
execute if score dnl.generation_check dnl.success matches 1 run tellraw @a {"text":"[结构检测成功] - 数据包运行正常！你可以使用 /locate structure dnl:??? 查找结构！","color":"dark_green","italic":false}
execute if score dnl.generation_check dnl.success matches 0 run tellraw @a {"text":"[结构检测失败] - 世界中未检测到数据包结构，数据包可能未生效。","color":"red","italic":false}
