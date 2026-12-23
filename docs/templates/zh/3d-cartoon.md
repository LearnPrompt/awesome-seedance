[English](../en/3d-cartoon.md) | **中文**

[← 全部分类提示语模板](../../../README_zh.md#-分类提示语模板) · [模板索引](./README.md)

# 🎨 3D 卡通角色短片

> 一个拟人小角色撑起整条片子。外形逐项写死并全程复述，画风写成能测量的渲染项，时间轴切成一段一个动作目标。

<!-- 由 data/ 生成，请勿手改；改 data/templates-local.json 后跑 npm run generate -->

<table>
<tr>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/ayzalnooor24521-seedance-ai-4a336f514777?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/ayzalnooor24521-seedance-ai-4a336f514777.jpg" width="200" alt="Seedance 双角色 3D 卡通：小蝴蝶的十四秒"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/caden-flux-seedance-ai-473fedbbc75f?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/caden-flux-seedance-ai-473fedbbc75f.jpg" width="200" alt="月光池塘里的迷你青蛙大厨"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/seedance-made-with-seedance-2-5-71bc731fe900?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/cases/ae82336c097b.jpg" width="200" alt="沙发上相拥亲吻的萌兔"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/seedance-made-with-seedance-2-5-e2f2af930d0e?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/cases/3bf9f7d54c88.jpg" width="200" alt="蓝围巾小水獭的飞越群山奇旅"></a></td>
</tr>
</table>

## 直接复制

点代码块右上角的复制按钮整段拿走，把【】里的内容换成你自己的，连同参考图一起发给任意 AI 对话（ChatGPT、Claude、豆包都行）。它会按这个模板替你写出一条可以直接丢进 Seedance 的提示语。

````text
我要做一条 3D 卡通动画短片，【主角是一只戴红围巾的小刺猬，圆眼睛，走路一摇一摆】，【故事是它在雨夜给一只迷路的萤火虫带路回家】。请根据下面这个提示语模板，帮我改写成一条可以直接用的 Seedance 视频提示语：

#### 3D 卡通角色短片

一个拟人小角色撑起整条片子。外形逐项写死并全程复述，画风写成能测量的渲染项，时间轴切成一段一个动作目标。

**适用场景:** 皮克斯味的动画短片，主角是个可爱角色：动物厨师、幼龙、黏土质感但运动平滑的小家伙。

**要点:**

- 角色写成零件清单，再补一句把它冻住。青蛙大厨那条把皮肤、眼睛、嘴、脸颊、蹼足、厨师服逐项写出来，然后跟一句 `Keep the exact same frog appearance, outfit, proportions`；水獭冒险那条用的是 `Maintain the exact same character design, proportions, fur pattern`。
- 把风格词换成渲染项。沙发萌兔那条要的是柔软真实的绒毛、电影景深、奶油焦外，再补一句 `premium Pixar-like quality without copying any specific existing character`。
- 正文切成带标题的段。青蛙大厨从 `0–5 SEC — THE RESTAURANT` 一路排到 `27–30 SEC — THE PAYOFF`；水獭冒险用的是 `SCENE 1 — Meadow Chase`，每段点名地点和情绪。
- 情绪写成能动起来的身体动作。青蛙大厨那条写 `He moves one tiny vegetable approximately one millimeter` 和 `His eyes narrow`，揭晓那拍写 `The hedgehog's ears shoot upward`，比写一句大家很惊讶更容易落地。
- 收尾放一份针对动画翻车的排除清单。小蝴蝶那条以 `No character changes, face distortion, extra characters, outfit changes, flickering, deformed hands` 收尾，冰淇淋水獭那条补的是 `no distorted anatomy, no extra characters`。

**示例:** [#1](https://goodcase.ai/cases/ayzalnooor24521-seedance-ai-4a336f514777) [#2](https://goodcase.ai/cases/caden-flux-seedance-ai-473fedbbc75f) [#3](https://goodcase.ai/cases/seedance-made-with-seedance-2-5-71bc731fe900) [#4](https://goodcase.ai/cases/seedance-made-with-seedance-2-5-e2f2af930d0e)

**结构:**

1. 开篇一句定片型：时长、3D 动画短片、画幅、整体调性
2. 角色段：外形逐项、服装、性格，末尾加一句保持不变
3. 正文按秒或按 SCENE 切段，每段一个地点加一个动作目标
4. 段内写微动作和表情变化，让情绪靠动作出来
5. 视觉与渲染段：毛发、景深、光线、材质、焦外
6. 镜头与情绪段：推镜、跟拍、特写，再加一行 mood 词
7. 排除清单收尾：外形变化、脸崩、多余角色、闪烁、文字水印

**常见坑:**

- 只丢一个皮克斯风就收尾。模型还给你的是通用 CG，照萌兔那条把绒毛、景深、光线和焦外一项项写出来。
- 角色只在开头锁一次。片子走到中段外形就开始漂，每个场景开头重提识别物，比如蓝围巾、过大的厨师帽。
- 场景数量超过时长能装的。水獭那条 40 秒塞了 9 个场景，每段不到五秒，动作只能一滑而过。先砍场景，一段留一个动作目标。
- 让角色做精细手部操作又不设防。青蛙大厨用镊子摆香草这种动作最容易长出多余手指，把 `deformed hands` 写进排除清单，或者改成整只爪子抓。
````

## 三步用起来

| 步骤 | 做什么 |
| --- | --- |
| 1 | 复制上面整段，把【】换成你的产品、人物或场景，能给参考图就给 |
| 2 | 发给任意 AI 对话，拿到一条按这个结构写好的 Seedance 提示语 |
| 3 | 粘到 Seedance（即梦 / Dreamina）生成；效果不对先回头看常见坑，再改提示语重跑 |

## 这一类的案例（已归类 83 条，按热度）

| 预览 | 案例 | 版本 | 热度 |
| --- | --- | --- | --- |
| <a href="https://goodcase.ai/cases/seedance-2-5-a-funny-and-heartwarming-3d-animated-comedy-featuring-a-beautiful-young-pregnan-e17face1bf16?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/055d747efcc0.jpg" width="160" alt="孕妇试穿浅蓝孕妇装并与丈夫相拥"></a> | [孕妇试穿浅蓝孕妇装并与丈夫相拥](https://goodcase.ai/cases/seedance-2-5-a-funny-and-heartwarming-3d-animated-comedy-featuring-a-beautiful-young-pregnan-e17face1bf16?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 98 |
| <a href="https://goodcase.ai/cases/seedance-2-5-create-a-heartwarming-cinematic-3d-animated-short-film-about-a-loving-mother-an-5aa4cf65862e?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/311c2dd24ff0.jpg" width="160" alt="母亲清晨照料幼女直至疲惫"></a> | [母亲清晨照料幼女直至疲惫](https://goodcase.ai/cases/seedance-2-5-create-a-heartwarming-cinematic-3d-animated-short-film-about-a-loving-mother-an-5aa4cf65862e?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 98 |
| <a href="https://goodcase.ai/cases/seedance-2-5-characters-keep-identical-in-every-shot-20450b673cf1?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/36cf5c70e1f5.jpg" width="160" alt="卡通小动物从湿地悬崖跌落逃入海中"></a> | [卡通小动物从湿地悬崖跌落逃入海中](https://goodcase.ai/cases/seedance-2-5-characters-keep-identical-in-every-shot-20450b673cf1?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 96 |
| <a href="https://goodcase.ai/cases/seedance-made-with-seedance-2-5-73b10f69e32a?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/88ca30c0568f.jpg" width="160" alt="幼儿开门学字母与单词"></a> | [幼儿开门学字母与单词](https://goodcase.ai/cases/seedance-made-with-seedance-2-5-73b10f69e32a?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 96 |
| <a href="https://goodcase.ai/cases/seedance-2-5-create-a-beautiful-heartwarming-christmas-themed-3d-animated-short-film-in-a-h-2e7a32e460d5?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/0dd1a804a1a9.jpg" width="160" alt="小女孩买下圣诞雪球，卖家由落寞到兴旺"></a> | [小女孩买下圣诞雪球，卖家由落寞到兴旺](https://goodcase.ai/cases/seedance-2-5-create-a-beautiful-heartwarming-christmas-themed-3d-animated-short-film-in-a-h-2e7a32e460d5?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 95 |
| <a href="https://goodcase.ai/cases/seedance-2-5-style-characters-b6d70915c72e?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/5891f07bc6c3.jpg" width="160" alt="幼兽变身载具追逐草原天空与海底"></a> | [幼兽变身载具追逐草原天空与海底](https://goodcase.ai/cases/seedance-2-5-style-characters-b6d70915c72e?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 94 |
| <a href="https://goodcase.ai/cases/seedance-2-5-made-with-seedance-2-5-d46c440165fa?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/e7b938f20d48.jpg" width="160" alt="萌娃学爸爸剃须，泡沫胡子逗笑父母"></a> | [萌娃学爸爸剃须，泡沫胡子逗笑父母](https://goodcase.ai/cases/seedance-2-5-made-with-seedance-2-5-d46c440165fa?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 93 |
| <a href="https://goodcase.ai/cases/zeuuss-01-seedance-2-0-ai-eb5e3f32c947?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/80e7f7d43485.jpg" width="160" alt="小女孩自剪刺猬头，妈妈惊倒在地"></a> | [小女孩自剪刺猬头，妈妈惊倒在地](https://goodcase.ai/cases/zeuuss-01-seedance-2-0-ai-eb5e3f32c947?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 91 |
| <a href="https://goodcase.ai/cases/0xdripz-seedance-2-5-ai-88052b9167de?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/1eb69f3277b6.jpg" width="160" alt="屋顶小茶壶机器人用胸口蓝光救起坠星"></a> | [屋顶小茶壶机器人用胸口蓝光救起坠星](https://goodcase.ai/cases/0xdripz-seedance-2-5-ai-88052b9167de?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 89 |
| <a href="https://goodcase.ai/cases/seedance-2-5-create-a-high-quality-3d-animated-family-comedy-video-in-a-colorful-pixar-inspi-7b25cf5b0f83?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/f99008d821ab.jpg" width="160" alt="萌娃给胖爸爸涂妆扎蝴蝶结"></a> | [萌娃给胖爸爸涂妆扎蝴蝶结](https://goodcase.ai/cases/seedance-2-5-create-a-high-quality-3d-animated-family-comedy-video-in-a-colorful-pixar-inspi-7b25cf5b0f83?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 87 |
| <a href="https://goodcase.ai/cases/seedance-2-5-made-with-seedance-2-5-ab2f8c8eec6c?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/7e3154d06ba2.jpg" width="160" alt="严肃的萌娃医生与紧张的成年病人"></a> | [严肃的萌娃医生与紧张的成年病人](https://goodcase.ai/cases/seedance-2-5-made-with-seedance-2-5-ab2f8c8eec6c?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 85 |
| <a href="https://goodcase.ai/cases/seedance-2-5-create-a-40-second-high-quality-cinematic-3d-animated-short-film-with-expressiv-15f39719d652?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/f1220fcd56b9.jpg" width="160" alt="女孩出门一天后回家遇见橘猫"></a> | [女孩出门一天后回家遇见橘猫](https://goodcase.ai/cases/seedance-2-5-create-a-40-second-high-quality-cinematic-3d-animated-short-film-with-expressiv-15f39719d652?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 83 |

其余 71 条在[完整画廊](../../gallery.zh.md)和 [goodcase.ai](https://goodcase.ai/cases?filter=video&q=seedance&utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) 上。

---

[← 上一个：定格动画与步进节奏](./stop-motion-cadence.md) · [下一个：打斗编排 →](./combat-choreography.md)
