### installation message ###
tellraw @a[tag=!dnl.intro_message] {"text":"","bold":true}
tellraw @a[tag=!dnl.intro_message] [{"text":"\"Dungeon Now Loading 16.1% version 1.18.2 - Castle Update!\"","color":"gold"},{"translate":" is installed and ready to play!","color":"white"}]
tellraw @a[tag=!dnl.intro_message] {"text":"","bold":true}

tellraw @a[tag=!dnl.intro_message] {"text":"点击加入官方 Discord 服务器！","color":"blue","italic":false,"hoverEvent":{"action":"show_text","contents":[{"text":"点击！","color":"yellow","italic":false}]},"clickEvent":{"action":"open_url","value":"https://discord.gg/nMGB6a5RVE"}}
tellraw @a[tag=!dnl.intro_message] {"text":"","bold":true}

tellraw @a[tag=!dnl.intro_message] {"text":"点击访问官方 Wiki 百科！","color":"dark_aqua","italic":false,"hoverEvent":{"action":"show_text","contents":[{"text":"点击！","color":"yellow","italic":false}]},"clickEvent":{"action":"open_url","value":"https://dungeon-now-loading.fandom.com/wiki/"}}
tellraw @a[tag=!dnl.intro_message] {"text":"","bold":true}

tellraw @a[tag=!dnl.intro_message] {"text":"[服务器专用] /function dnl.lib:server","color":"dark_green"}
tellraw @a[tag=!dnl.intro_message] {"text":"如果你在服务器中使用此数据包，可执行下方指令开启服务器模式以修复联机兼容问题。","color":"dark_green"}
tellraw @a[tag=!dnl.intro_message] {"text":"","bold":true}
tag @a add dnl.intro_message
