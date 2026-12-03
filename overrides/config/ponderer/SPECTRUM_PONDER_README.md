# 光谱世界 · 思索（Ponderer）内容

来源：光谱世界 1.13.0 指南书（Modonomicon）条目 + 反编译功能 + 精致光谱（refined_spectrum）自动化支持。文字保持简洁，只写结构、材料与核心功能。

## 文件

- 场景 `config/ponderer/scripts/spectrum_*.json`
- 结构 `config/ponderer/structures/spectrum_*.nbt`
  - `<名>.nbt` 完整结构（功能演示用）
  - `<名>_base.nbt` 只含 1 个方块（搭建起点，保证结构非空且尺寸正确）
  - `<名>_up.nbt` 带升级槽的蓝图（不含升级方块）

## 三段结构

1. `structure`：展示只有 1 格的 `_base`，然后**逐个** `set_block` 从第 1 层铺到顶层，每个方块后跟 `idle:1`，即每 tick 放一块，带 `spawnParticles` 落位粒子。
2. `usage`：完整结构 + 功能说明；右键操作在该条文字**之前**插 `show_controls` 图示。
3. `upgrades`：带槽蓝图 → 逐个放置 `spectrum:upgrade_speed`（合成加速器）→ 说明放置位置。

> 注意：`set_block` **不能**用 `immediateDisplay:false`，否则方块只会在时间轴上“排定”而永不显示（上一版只剩底座就是这个原因）。

## 液体按桶计

- 附魔基座：4 桶液态水晶
- 炼化炉：6 桶熔岩

## 场景清单

| 场景 | 尺寸 | 说明 |
| --- | --- | --- |
| spectrum_pedestal_basic | 11×11×4 | 含升级段 + RS 自动化 |
| spectrum_pedestal_advanced | 13×13×6 | 4 个合成加速器 + RS 自动化 |
| spectrum_pedestal_complex | 13×13×7 | 已适配 1.13.0 刻纹月长石/缟玛瑙玄武岩 + RS 自动化 |
| spectrum_fusion_shrine | 9×9×5 | 4 个升级槽 + RS 自动化 |
| spectrum_spirit_instiller | 8×6×9 | 2 个升级槽（刻纹缟玛瑙玄武岩上）+ RS 自动化 |
| spectrum_enchanter | 11×5×11 | 4 个升级槽 + RS 自动化 |
| spectrum_cinderhearth | 4×4×5 | 2 个升级槽 + RS 自动化 |
| spectrum_connection_node | 9×4×5 | 绘彩连接节点（中继、染色、红石与升级） |
| spectrum_provider_node | 7×4×5 | 绘彩供给节点（物品/流体/全能） |
| spectrum_storage_node | 9×4×5 | 绘彩存储节点（物品/流体/全能） |
| spectrum_sender_node | 9×4×5 | 绘彩发送节点（物品/流体/全能） |
| spectrum_gather_node | 9×4×5 | 绘彩收集节点（物品/流体/全能） |
| spectrum_ink_node | 9×4×5 | 绘彩墨水节点（墨水共享、RS 墨水终端、红石与染色） |
| spectrum_twill | 9×7×9 | 捕色器（含亮纹/翠玉捕色器） |
| spectrum_vantaclast | 9×7×9 | 蚀彩机（树叶转化为黑暗物质） |

## 生效

`/ponderer reload` 后手持对应物品查看。

## 可调

- 搭建速度：每个方块后 `idle:1`，调大则更慢、更清楚。
- 文字时长：`duration:55`，间隔 `idle:65`。
- 月长石雕文 `facing` 做了 90° 旋转使其横向连纹，可回退。
- 旧草稿 `scripts/pedestal_basic_amethyst.json` 可删。
