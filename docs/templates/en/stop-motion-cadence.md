**English** | [中文](../zh/stop-motion-cadence.md)

[← All prompt templates](../../../README.md#-prompt-templates-by-category) · [Template index](./README.md)

# 🎨 Stop motion and stepped cadence

> Stop motion is a timing spec before it is a look. Pin the frame rate and the hold count, name the craft material, and ban the three things that silently smooth it away.

<!-- Generated from data/. Do not hand-edit; change data/templates-local.json and run npm run generate -->

<table>
<tr>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/case-69e5879cc5a7?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/case-69e5879cc5a7.jpg" width="200" alt="Stop-Motion Animation: Wolf Pack Attack Sequence"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/case-b079faa80f0f?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/case-b079faa80f0f.jpg" width="200" alt="Stop-Motion Oil Painting Animation"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/case-0287a838e662?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/case-0287a838e662.jpg" width="200" alt="Hand-Drawn Stop Motion: Blizzard Scene"></a></td>
<td align="center" valign="top"><a href="https://goodcase.ai/cases/case-50ba683413ff?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=strip"><img src="https://media.goodcase.ai/media/poster/case-50ba683413ff.jpg" width="200" alt="Stop-Motion Playing Card Art Short"></a></td>
</tr>
</table>

## Copy this

Hit the copy button on the block, replace everything in [square brackets] with your own details, and send it to any AI chat (ChatGPT, Claude, Gemini) together with your reference images. It will write a Seedance-ready prompt for you that follows this template.

````text
I want a clip with a stop-motion feel. [Materials: felt and clay.] [Content: a little felt fox pitching a tent in the forest.] [The stepped, frame-by-frame cadence should be obvious.] Using the prompt template below, rewrite it into one ready-to-use Seedance video prompt for me:

#### Stop motion and stepped cadence

Stop motion is a timing spec before it is a look. Pin the frame rate and the hold count, name the craft material, and ban the three things that silently smooth it away.

**Use when:** Claymation, paper-cut, moving-oil-painting, collage and tabletop object animation. 24 cases in the corpus sit in this family.

**Guidance:**

- Pin the cadence numerically: `True 12fps, ANIMATED ON TWOS: 12 distinct hand-painted drawings per second, each pose held two frames then snapping to the next, never gliding`.
- Name the material and exclude its neighbours in the same breath. The wolf-attack case writes a hand-painted 2D look, a moving oil painting, NOT clay, NOT puppets, NOT 3D.
- The negative trio is mandatory: NO smooth interpolation, NO motion blur, NO morphing. These three are the main routes by which stepped motion gets silently smoothed back out.
- For tabletop work, lock the camera completely — perfectly locked top-down overhead, no camera movement, no hands, no surrounding objects — and let only the subject change.
- Add craft imperfections as requirements: uneven handmade edges, tiny positional jitter between poses, an occasional one-frame motion smear, and a constant painterly boil in the outlines.

**Examples:** [#1](https://goodcase.ai/cases/case-69e5879cc5a7) [#2](https://goodcase.ai/cases/case-b079faa80f0f) [#3](https://goodcase.ai/cases/case-0287a838e662) [#4](https://goodcase.ai/cases/case-50ba683413ff)

**Structure:**

1. Cadence declaration: frames per second, frames held per pose, snap not glide
2. Craft material, with adjacent materials explicitly excluded
3. Negative block: no smooth interpolation, no motion blur, no morphing
4. Camera and surface: locked overhead or locked stage, no hands, no extra objects
5. Segment-by-segment transformation of the subject

**Pitfalls:**

- Not separating environment motion from subject motion. Blizzard haze, smoke and water may drift smoothly while figures step on twos, but you have to say so or everything smooths out together.
- Asking for stop motion and a long moving camera shot at once. These are contradictory requirements and the camera move usually wins.
- Requesting clay and paper in the same prompt. Their light behaviour differs, and the model blends them into an ambiguous surface.
- Keeping normal-scale action at 12fps. Stepped animation drops readability on fast motion, so exaggerate the pose amplitude.
````

## Three steps

| Step | What to do |
| --- | --- |
| 1 | Copy the whole block above and replace the [bracketed] parts with your product, person or scene. Attach reference images if you can. |
| 2 | Send it to any AI chat and get back a Seedance prompt written to this structure. |
| 3 | Paste that prompt into Seedance (Dreamina / Jimeng) and generate. If the result is off, check the pitfalls first, then adjust and re-run. |

## Cases in this category (15 filed, by heat)

| Preview | Case | Version | Heat |
| --- | --- | --- | --- |
| <a href="https://goodcase.ai/cases/erling-haaland-525acabe78da?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/erling-haaland-525acabe78da.jpg" width="160" alt="Erling Haaland Claymation Gardening"></a> | [Erling Haaland Claymation Gardening](https://goodcase.ai/cases/erling-haaland-525acabe78da?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 81 |
| <a href="https://goodcase.ai/cases/seedance-create-a-21-second-vertical-9-16-cinematic-stop-motion-animation-557fa2797476?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/89da8d0df670.jpg" width="160" alt="Twenty-One-Second Vertical Stop-Motion Nature Figure"></a> | [Twenty-One-Second Vertical Stop-Motion Nature Figure](https://goodcase.ai/cases/seedance-create-a-21-second-vertical-9-16-cinematic-stop-motion-animation-557fa2797476?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 77 |
| <a href="https://goodcase.ai/cases/seedance-using-the-reference-image-as-the-exact-final-frame-create-a-10-second-stop-mot-eb31041e1c1d?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/d331b0b4f759.jpg" width="160" alt="Miniature Workers Weave “Smiling” from Red Rope"></a> | [Miniature Workers Weave “Smiling” from Red Rope](https://goodcase.ai/cases/seedance-using-the-reference-image-as-the-exact-final-frame-create-a-10-second-stop-mot-eb31041e1c1d?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 54 |
| <a href="https://goodcase.ai/cases/seedance-2-6-create-a-60-second-cinematic-3d-stop-motion-animated-short-film-with-a-fascinat-b663a8000d04?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/39341b79dee7.jpg" width="160" alt="Clay stop-motion drive to the Saragach gas station"></a> | [Clay stop-motion drive to the Saragach gas station](https://goodcase.ai/cases/seedance-2-6-create-a-60-second-cinematic-3d-stop-motion-animated-short-film-with-a-fascinat-b663a8000d04?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 52 |
| <a href="https://goodcase.ai/cases/seedance-grandpa-saw-it-25cbcf811a44?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/d7930f78d7cc.jpg" width="160" alt="Colored-Pencil Samurai Wreck the Desk and Return to the Page"></a> | [Colored-Pencil Samurai Wreck the Desk and Return to the Page](https://goodcase.ai/cases/seedance-grandpa-saw-it-25cbcf811a44?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 49 |
| <a href="https://goodcase.ai/cases/krishnasagrawal-seedance-2-5-ai-83bfab2b6fe6?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/e0f0380365f1.jpg" width="160" alt="Clay miniatures tracing five thousand years of money"></a> | [Clay miniatures tracing five thousand years of money](https://goodcase.ai/cases/krishnasagrawal-seedance-2-5-ai-83bfab2b6fe6?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 46 |
| <a href="https://goodcase.ai/cases/seedance-2-5-create-a-cinematic-ultra-realistic-15-second-stop-motion-style-miniature-craft-c43cb05be517?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/288661e42631.jpg" width="160" alt="Handcrafting a Miniature Pirate Ship from Brown Clay"></a> | [Handcrafting a Miniature Pirate Ship from Brown Clay](https://goodcase.ai/cases/seedance-2-5-create-a-cinematic-ultra-realistic-15-second-stop-motion-style-miniature-craft-c43cb05be517?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.5 | 36 |
| <a href="https://goodcase.ai/cases/seedance-2-0-wake-up-autumn-one-step-and-the-monochrome-world-blooms-with-amber-27a3cd0cf288?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/e0640c78f5a4.jpg" width="160" alt="A paper-cut fox walks as autumn color blooms from ivory"></a> | [A paper-cut fox walks as autumn color blooms from ivory](https://goodcase.ai/cases/seedance-2-0-wake-up-autumn-one-step-and-the-monochrome-world-blooms-with-amber-27a3cd0cf288?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 34 |
| <a href="https://goodcase.ai/cases/mayaaicreator-seedance-ai-99e38c199ba8?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/cases/6ba4b46a24b8.jpg" width="160" alt="Stop-Motion Clay Miniature Nutella Cafe"></a> | [Stop-Motion Clay Miniature Nutella Cafe](https://goodcase.ai/cases/mayaaicreator-seedance-ai-99e38c199ba8?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 16 |
| <a href="https://goodcase.ai/cases/case-69e5879cc5a7?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/case-69e5879cc5a7.jpg" width="160" alt="Stop-Motion Animation: Wolf Pack Attack Sequence"></a> | [Stop-Motion Animation: Wolf Pack Attack Sequence](https://goodcase.ai/cases/case-69e5879cc5a7?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 11 |
| <a href="https://goodcase.ai/cases/case-0287a838e662?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/case-0287a838e662.jpg" width="160" alt="Hand-Drawn Stop Motion: Blizzard Scene"></a> | [Hand-Drawn Stop Motion: Blizzard Scene](https://goodcase.ai/cases/case-0287a838e662?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 10 |
| <a href="https://goodcase.ai/cases/case-50ba683413ff?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases"><img src="https://media.goodcase.ai/media/poster/case-50ba683413ff.jpg" width="160" alt="Stop-Motion Playing Card Art Short"></a> | [Stop-Motion Playing Card Art Short](https://goodcase.ai/cases/case-50ba683413ff?utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases) | 2.0 | 8 |

The other 3 are in the [full gallery](../../gallery.md) and on [goodcase.ai](https://goodcase.ai/cases?filter=video&q=seedance&utm_source=awesome-seedance&utm_medium=github&utm_campaign=templates&utm_content=cases).

---

[← Previous: Anime and stylized style lock](./anime-style-lock.md) · [Next: 3D cartoon character short →](./3d-cartoon.md)
