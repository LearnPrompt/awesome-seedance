[English](../en/sports-extreme.md) | **中文**

[← 全部分类提示语模板](../../../README_zh.md#-分类提示语模板) · [模板索引](./README.md)

# 💥 体育与极限运动

> 这类片子全押在动作闭环上。从助跑到落地，每个环节按顺序写出来，要哪几项物理就点名哪几项，负面清单专门用来打掉飞行、悬浮和瞬移。

<!-- 由 data/ 生成，请勿手改；改 data/templates-local.json 后跑 npm run generate -->

<table>
<tr>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/seedance-269d1fc95820?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/seedance-269d1fc95820.jpg" width="200" alt="不会有人认为这是真的吧？😄"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/ayzalnooor24521-seedance-ai-db77eb406bfb?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/ayzalnooor24521-seedance-ai-db77eb406bfb.jpg" width="200" alt="高山雪场女子单板腾跃"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/nawalsehar-seedance-ai-9cff7acb6229?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/nawalsehar-seedance-ai-9cff7acb6229.jpg" width="200" alt="女子车手险胜山地自行车决赛"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/johnagi168-seedance-ai-792fb30bed36?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/cases/41f55c86bd5d.jpg" width="200" alt="水上人形墙螃蟹蹲挑战"></a></td>
</tr>
</table>

## 直接复制

点代码块右上角的复制按钮整段拿走，把【】里的内容换成你自己的，连同参考图一起发给任意 AI 对话（ChatGPT、Claude、豆包都行）。它会按这个模板替你写出一条可以直接丢进 Seedance 的提示语。

````text
我要做一条极限运动短片，【项目是滑板，场地是傍晚城市高架桥下的水泥碗池】，【我提供自己的照片当主角，全程锁脸和造型】。请根据下面这个提示语模板，帮我改写成一条可以直接用的 Seedance 视频提示语：

#### 体育与极限运动

这类片子全押在动作闭环上。从助跑到落地，每个环节按顺序写出来，要哪几项物理就点名哪几项，负面清单专门用来打掉飞行、悬浮和瞬移。

**适用场景:** 单板滑雪、山地骑行、跑酷、街头篮球、水上闯关，以及手机实拍风格的特技片段，身体必须服从重力和接触。

**要点:**

- 把特技写成一条有顺序的接触与反应链条。屋顶蹦极那条的 STUNT ENGINE 段从 `屋顶助跑 → 飞越护墙 → 高空下落 → 命中圆形弹性面中心` 一路排到落地，还要求 `接触—下陷—压缩—回弹` 四个阶段都看得见。
- 物理逐项点名。山地车决赛那条要的是 `suspension compression, braking, cornering, jump physics, dirt displacement`，车才会像车，而不是在地面上滑行。
- 人、车、赛道和光在开头一句话锁死。山谷骑行那条开篇就是 `Same female rider, bike, clothing, trail, and daylight throughout`，后面再也不重复描述。
- 所有反应都从接触开始。水上闯关那条写了 `反应必须由接触触发`，墙板真的碰到之前，不许她提前站起或者提前后仰。
- 负面清单留给作弊动作，不要拿来写审美。山地车决赛那条禁掉 `no teleportation, no floating bikes, no unrealistic physics`，蹦极那条还补了飞行、悬浮、隐形绳索和反重力。

**示例:** [#1](https://goodcase.ai/cases/seedance-269d1fc95820) [#2](https://goodcase.ai/cases/ayzalnooor24521-seedance-ai-db77eb406bfb) [#3](https://goodcase.ai/cases/nawalsehar-seedance-ai-9cff7acb6229) [#4](https://goodcase.ai/cases/johnagi168-seedance-ai-792fb30bed36)

**结构:**

1. 开头参数：时长、画幅、参考图、现场声，整体质感写成极限运动手机实拍
2. 全局连续性：场地、器械、主角、旁观者，各占一小段
3. 相机连续性：谁在拿着拍、镜头怎么走，写明不切镜、不换视角
4. 动作闭环：从助跑到落地，每个环节按顺序点名一次，连成一条链
5. 按时间码切拍，每拍写身体细节，再配上这一拍的相机动作
6. 约束段：环境位置不漂移，力从哪来说清楚，不能表现成飞行
7. 负面清单：造型漂移、机位瞬移、物理失效、受伤流血、字幕水印

**常见坑:**

- 只写结果，跳过接触。身体会在碰到东西之前就弹起来或者飞出去，接触、压缩、回弹各给一个时间段。
- 在一镜到底里塞额外机位。写上 `不切镜、不瞬移、不更换视角`，相机动作按摄影者跟着运动员跑来描述。
- 落地轻飘，站直了就站住。要求屈膝屈髋深度下沉吸收冲击，再把 `落地无重量，站直落地` 放进负面清单。
- 翻转方向和圈数写得太死。四肢会扭曲穿模，蹦极那条写的是 `不要锁定具体翻转方向`，要的是自然连续的旋转。
````

## 三步用起来

| 步骤 | 做什么 |
| --- | --- |
| 1 | 复制上面整段，把【】换成你的产品、人物或场景，能给参考图就给 |
| 2 | 发给任意 AI 对话，拿到一条按这个结构写好的 Seedance 提示语 |
| 3 | 粘到 Seedance（即梦 / Dreamina）生成；效果不对先回头看常见坑，再改提示语重跑 |

## 这一类的案例（已归类 19 条，按热度）

| 预览 | 案例 | 版本 | 热度 |
| --- | --- | --- | --- |
| <a href="https://goodcase.ai/cases/eugbass-seedance-2-5-ai-bdd7f220ef37?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/92b4f5559b78.jpg" width="160" alt="雪地白马上倒立弯弓射中粉气球"></a> | [雪地白马上倒立弯弓射中粉气球](https://goodcase.ai/cases/eugbass-seedance-2-5-ai-bdd7f220ef37?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 88 |
| <a href="https://goodcase.ai/cases/seedance-269d1fc95820?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/seedance-269d1fc95820.jpg" width="160" alt="不会有人认为这是真的吧？😄"></a> | [不会有人认为这是真的吧？😄](https://goodcase.ai/cases/seedance-269d1fc95820?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 87 |
| <a href="https://goodcase.ai/cases/seedance-2-5-create-a-30-second-cinematic-adventure-featuring-one-athletic-miniature-woman-a-f6c3d40e8edd?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/3b9300fbc51d.jpg" width="160" alt="微缩女子的便利店跑酷冒险"></a> | [微缩女子的便利店跑酷冒险](https://goodcase.ai/cases/seedance-2-5-create-a-30-second-cinematic-adventure-featuring-one-athletic-miniature-woman-a-f6c3d40e8edd?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 85 |
| <a href="https://goodcase.ai/cases/ayzalnooor24521-seedance-ai-db77eb406bfb?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/ayzalnooor24521-seedance-ai-db77eb406bfb.jpg" width="160" alt="高山雪场女子单板腾跃"></a> | [高山雪场女子单板腾跃](https://goodcase.ai/cases/ayzalnooor24521-seedance-ai-db77eb406bfb?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 73 |
| <a href="https://goodcase.ai/cases/seedance-2-5-explosive-sprint-start-on-professional-track-stadium-close-up-of-spikes-pushin-804378ee0755?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/734b08194857.jpg" width="160" alt="田径拳击篮球冲浪的运动广告蒙太奇"></a> | [田径拳击篮球冲浪的运动广告蒙太奇](https://goodcase.ai/cases/seedance-2-5-explosive-sprint-start-on-professional-track-stadium-close-up-of-spikes-pushin-804378ee0755?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 71 |
| <a href="https://goodcase.ai/cases/seedance-2-5-15-seconds-16-9-horizontal-format-cinematic-photorealistic-cinematography-ea243b1329ff?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/b2e1b50231f2.jpg" width="160" alt="雾中石柱峰露营者跳崖开伞"></a> | [雾中石柱峰露营者跳崖开伞](https://goodcase.ai/cases/seedance-2-5-15-seconds-16-9-horizontal-format-cinematic-photorealistic-cinematography-ea243b1329ff?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 66 |
| <a href="https://goodcase.ai/cases/seedance-ultra-realistic-viral-smartphone-video-in-one-continuous-handheld-shot-4702582e360c?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/0f6e8055f9d7.jpg" width="160" alt="金发女子高跟鞋踢出精彩进球"></a> | [金发女子高跟鞋踢出精彩进球](https://goodcase.ai/cases/seedance-ultra-realistic-viral-smartphone-video-in-one-continuous-handheld-shot-4702582e360c?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 65 |
| <a href="https://goodcase.ai/cases/seedance-create-a-15-second-photorealistic-cinematic-animated-urban-adventure-sequence-f-92f2a4a51ac5?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/d9e8d052ad57.jpg" width="160" alt="自行车快递员穿梭都市"></a> | [自行车快递员穿梭都市](https://goodcase.ai/cases/seedance-create-a-15-second-photorealistic-cinematic-animated-urban-adventure-sequence-f-92f2a4a51ac5?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 56 |
| <a href="https://goodcase.ai/cases/seedance-2-5-i-m-a-flexible-girl-0a4d9719d867?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/ec4e8d1301a8.jpg" width="160" alt="大象抛起女杂技演员翻空落上马背"></a> | [大象抛起女杂技演员翻空落上马背](https://goodcase.ai/cases/seedance-2-5-i-m-a-flexible-girl-0a4d9719d867?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 54 |
| <a href="https://goodcase.ai/cases/nawalsehar-seedance-ai-9cff7acb6229?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/nawalsehar-seedance-ai-9cff7acb6229.jpg" width="160" alt="女子车手险胜山地自行车决赛"></a> | [女子车手险胜山地自行车决赛](https://goodcase.ai/cases/nawalsehar-seedance-ai-9cff7acb6229?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 50 |
| <a href="https://goodcase.ai/cases/seedance-2-0-create-it-30-second-video-featuring-a-breathtaking-cinematic-acrobatic-performa-d8c6b0e19d99?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/a396247022dc.jpg" width="160" alt="白衣女子在山间碧湖高桩上腾跃"></a> | [白衣女子在山间碧湖高桩上腾跃](https://goodcase.ai/cases/seedance-2-0-create-it-30-second-video-featuring-a-breathtaking-cinematic-acrobatic-performa-d8c6b0e19d99?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 50 |
| <a href="https://goodcase.ai/cases/nawalsehar-seedance-ai-e50de3d2896e?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/nawalsehar-seedance-ai-e50de3d2896e.jpg" width="160" alt="Seedance 单板滑雪地形公园流畅滑行短片"></a> | [Seedance 单板滑雪地形公园流畅滑行短片](https://goodcase.ai/cases/nawalsehar-seedance-ai-e50de3d2896e?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 48 |

其余 7 条在[完整画廊](../../gallery.zh.md)和 [goodcase.ai](https://goodcase.ai/cases?filter=video&q=seedance&utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) 上。

---

[← 上一个：奇幻科幻大场面](./epic-fantasy-scifi.md)
