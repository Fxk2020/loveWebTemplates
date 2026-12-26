# 和你去看海 · FXK & LYN

一本从高三的夏天写起的手绘纪念册。故事从 2017 年开始，相伴天数从 2022 年 1 月 16 日开始。

[![两人牵手站在海边，远方是帆船和灯塔](TimelineRecords/images/story/cover.webp)](TimelineRecords/index_love.html)

## 本地打开

网页入口是 [TimelineRecords/index_love.html](TimelineRecords/index_love.html)。可以直接用浏览器打开文件，也可以从仓库根目录运行下面的命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory TimelineRecords
```

浏览器访问 [http://127.0.0.1:8000/index_love.html](http://127.0.0.1:8000/index_love.html)。终端中按 `Ctrl+C` 停止服务。无需构建或安装前端依赖。

## 翻阅

- 选择时间轴上的日期，点击箭头，或在回忆上左右滑动。用键盘聚焦时间轴后，可用方向键翻页，用 Home 和 End 跳到首尾。
- 点击相册里的照片或插画查看大图。用方向键或滑动切换，按 Esc 关闭。
- 点信封拆信。收下心意后，爱心只保存在当前浏览器的本地存储中。再点一次即可取消。浏览器禁止存储时，状态只保留到页面关闭或刷新。
- 右上角控制音乐播放。原有音频仅在播放时请求。页面不加载外部统计脚本。
- 系统开启减少动态效果时，页面关闭装饰动画。禁用脚本也可以连续阅读全部故事和信件。

## 继续写故事

主要内容在 [index_love.html](TimelineRecords/index_love.html)。样式在 [story.css](TimelineRecords/css/story.css)，交互在 [story.js](TimelineRecords/js/story.js)。

| 要改什么 | 从哪里改 |
| --- | --- |
| 名字和信件 | 搜索 `FXK`、`LYN`，信件正文在 `#mail` 中。 |
| 相伴天数 | 同步修改 `.cover__since time` 的 `datetime` 和显示日期。起始日为第 1 天，按北京时间零点换日。 |
| 新增回忆 | 在 `.journal__pages` 中复制一篇 `article.page`，放在翻页按钮 `.pager` 之前。更新 `data-tick`、日期、标题、段落和配图。导航和总页数自动生成。 |
| 真实照片 | 在 `.album__photo` 中更新链接、图片路径、尺寸、说明和替代文本。同一张合照也用于第九篇回忆。 |
| 插画 | 在 `.album__grid` 中复制图片链接。故事页中的图片链接与相册中的 `href` 一致时，两处共用大图浏览。 |
| 封面 | 分别替换横版和竖版。横版在左侧留空，竖版在上半部留空，文字由网页排版。 |

[原站合照的本地版](TimelineRecords/images/story/memory.webp) 保留原画面，已压缩并移除 EXIF。其余七张场景图是根据故事创作的插画。合照没有参与插画生成。公开分享前请留意私人照片和音乐的使用范围。

标题使用 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的 WOFF2 子集，随附 [SIL Open Font License](TimelineRecords/fonts/OFL.txt)。新增的字如果不在子集内，会自动使用后备字体。要统一笔迹，可以从上游下载原始字体，用 FontTools 的 `pyftsubset` 按新的标题与手写注记重新生成 `hand.woff2`。

## 插画与提示词

使用内置 ImageGen 生成，再将选用的画面编码为 WebP。先绘制横版封面，以这张插画作竖版、约会、海岸和日落场景的参考。教室和列车场景按文字独立生成。约会画面另做了一次细节修正。

<details>
<summary>查看七组生成提示词</summary>

### [海边封面](TimelineRecords/images/story/cover.webp)

```text
Use case: illustration-story. An original masterful hand-painted animated feature background and characters for a romantic Chinese seaside picture-book cover, a single full-bleed extra-wide horizontal illustration in 16:9 landscape, NO TEXT. Luminous breezy summer on a promontory overlooking Weihai's azure sea in northern China. In the RIGHT third, seen from behind, two ADULT Chinese sweethearts stand close together gently holding hands, looking out to sea: the taller man on the LEFT with tousled short black hair, loose white short sleeved shirt with cool blue shadows, navy slacks, a slim brown crossbody strap with a small brown satchel on his outer hip; the woman on his RIGHT in a billowing white summer midi dress, long chestnut-black hair streaming right in the wind, a golden wheat straw sun hat with coral red ribbon and long flying ends, her right hand holding the hat brim. Their silhouettes read beautifully against the sea. A simple weathered pale railing beyond them. Detailed sunlit windswept green grass with bright white daisies and little buttercups in the bottom of frame, especially right side. There is a small white lighthouse with a red cap on a distant rocky point with pine trees on far right, a scattering of red-roof houses. A vast breathtaking open turquoise-to-cobalt sea gently sparkling with flecks of white paint and just TWO tiny white sailboats in the distance. Enormous billowing ivory summer cumulus clouds rise dramatically BEHIND the couple on the RIGHT, a few delicate high gulls. Use light and atmospheric scale.
IMPORTANT LAYOUT: horizon about 58% down from the top. Center of couple at x=74% of canvas, their heads around 40% height and grass obscuring ankles at 92% height, prominent beautiful couple should occupy about half the height. Leave the LEFT 50% from 12% to 55% height as CALM, OPEN, LIGHT pale sky blue fading to luminous warm ivory mist above horizon, empty of clutter with just subtle watercolor texture, for dark type to be added later. Let the picture extend edge to edge with gentle wave details in the lower left. Only very bottom has foreground. Dynamic banks of clouds on RIGHT, not the left. Avoid too many objects. Sky rich clear summer blue at top.
Style: exceptionally beautiful hand drawn cinematic 2D illustration, fine Japanese-animation-inspired linework, expressive gouache and transparent watercolor on cold press paper, detailed art poster, painterly strokes, light grain, confident color, nostalgic summer holiday glow, soft golden rim lighting. Authentic inked cel characters, anatomically correct, natural clothes, playful sunlight. Dreamy and vivid, NOT hazy overall. No logos, no signatures, no letters, no frame, no typography, no UI, no collage, no photographic look, no 3D render or hyperreal shading.
```

### [手机竖版封面](TimelineRecords/images/story/cover-mobile.webp)

```text
Use case: illustration-story. Edit this full bleed book cover to a very tall and narrow, vertical 9:19 composition for a phone. KEEP THE SAME beautiful nostalgic painted illustration, the very same two people in the same outfits, same style and rich blue, turquoise, sunlight, summer clouds, white sailboat, red cap lighthouse, daisies at bottom and red ribbons. RECOMPOSE THE GEOMETRY substantially so the couple, centered horizontally slightly right, takes up ONLY the lower 46% of the picture. Their heads at about 53% from the top, legs in the grass near the bottom at 93%. Horizon and sailboat around 67% down with a glimpse of coast at the right. The top HALF of the illustration is almost entirely calm light blue sky for dark writing to be added later, especially clear 15%-46% down in center, soft warm ivory near horizon; just a few delicate wisps on edges, large puffy clouds start at ~46% down behind the figures. No type, no interface, no borders, no new elements. Make it a very tall portrait illustration, room for typography in the upper half is essential.
```

### [高三的夏天](TimelineRecords/images/story/summer.webp)

```text
Use case: illustration-story. Single full-bleed landscape 4:3 plate from an original animated picture book, painted by hand, absolutely no text, no frame. Exceptional cinematic 2D illustration, sensitive fine ink linework and detailed gouache background, transparent watercolour washes on textured paper, hand-painted quality of a classic Japanese animated film background, luminous nostalgic colors, authentic China. High craft and art direction. No signs, no legible letters, no logos, no typography, no UI, no collage, no photographic look, no 3D render. A gentle seaside palette of sky blue and deep teal shadows with warm sunlit ochre, crisp white accents and a tiny pop of red. Summer in a Chinese high school classroom, 2017. The most beautiful sunlit view from the doorway toward a tall open window on the back left. A breeze lifts a sheer white curtain high above honey colored wooden school desks with stacked textbooks and a blue pencil case. Dappled light through lush green sycamore leaves falls across the room, sunlight, startling blue sky with big cotton white clouds outside. By the window a slim Chinese teenage girl in a modest blue and white Chinese school tracksuit jacket, straight black hair in a loose ponytail with a tiny red tie, turns over her shoulder to smile shyly towards her classmate. In the nearer far RIGHT foreground the back of a male schoolmate with short black hair, dark glasses and blue and white high school sport uniform is partly seen, looking up from his stack of books. Subtle adolescent innocence, distant figures in the environment, airy and bright, warm motes of sunlight, a few sheets of paper flutter, careful intriguing perspective. Make the sunlight and movement of the curtains the star. Not a posed portrait. No writing on a blackboard.
```

### [两个城市](TimelineRecords/images/story/distance.webp)

```text
Use case: illustration-story. Single full-bleed landscape 4:3 plate from an original animated picture book, painted by hand, absolutely no text, no frame. Exceptional cinematic 2D illustration, sensitive fine ink linework and detailed gouache background, transparent watercolour washes on textured paper, hand-painted quality of a classic Japanese animated film background, luminous nostalgic colors, authentic China. High craft and art direction. No signs, no legible letters, no logos, no typography, no UI, no collage, no photographic look, no 3D render. A gentle seaside palette of sky blue and deep teal shadows with warm sunlit ochre, crisp white accents and a tiny pop of red. A wistful atmospheric blue hour as seen by a traveler on a train crossing northern China. Outside a large clean train window: an elevated railway bridge over a river at dusk, warm yellow and orange pinpricks of light in a blue city skyline reflected in the water. A white sleek Chinese high-speed train with a single narrow dark blue stripe goes across the distant bridge from left to right. Glorious faded coral, peach and pale pink sunset clouds on the low horizon, rich indigo blue at the top, a tiny white crescent moon. The emotional foreground is a blue tabletop at the bottom, a closed warm tan travel journal with a small red ribbon, simple white wired earbuds lying loose and a single dark phone, sunlight caught glinting on the rim. A deep blue train seat just visible to the left and a soft reflection in the glass. Beautifully observed quiet still life about a long-distance relationship. No people, no text, no clutter. The skyline and the sky occupy 75 percent of this painting.
```

### [第一次约会](TimelineRecords/images/story/date.webp)

```text
Use case: illustration-story. Paint a NEW standalone scene as the next page in the same picture book, using this illustration only as style and character reference. A cinematic 4:3 landscape format detailed 2D hand inked watercolor painting, edge to edge. First date on a February evening in a Chinese city. Close-up, cropped intimate moment, framed from the shoulders to the knees seen from BEHIND, a young adult couple in WINTER CLOTHES walking out of a little neighborhood movie theater into city lights. The young man on the left has a dark navy wool coat, and a brown messenger bag, the woman on right has a warm creamy white duffle coat and a vermilion knitted scarf with loose ends fluttering. Focus on their bare hands gently clasped between them in the center, correctly drawn, tender shy fingers interlaced, wrist to hands anatomically correct. A striped popcorn bucket tucked under her outer right arm. Old cinema marquee with warm rows of round glowing bulbs at the top and a glowing amber lobby, shimmering teal deep blue winter evening reflections on damp stone paving, moving distant city beyond. Use expressive gouache brushstrokes, crisp, detailed, a lyrical atmosphere in warm and cool, not photorealistic. NO straw hat, no ocean, no railings, NO text, no legible posters, no signs, no borders, no logo and no watermark.

Correction to this painted illustration. Keep the wonderfully romantic luminous gouache cinematic scene almost identical, characters seen from behind and walking AWAY. Please fix three small errors. 1) The cream coat on the woman has accidentally been drawn backwards; remove ALL toggles or fasteners from the back of her coat and instead paint a plain normal back of wool coat with an inverted pleat. 2) Carefully redraw both visible hands clasped together naturally, with accurate fingers and proportions, the young woman's LEFT hand joining the man's RIGHT hand, we see the smooth BACK of her hand with subtle fingers curved around the other hand. 3) Replace the oddly specific Shanghai Pearl tower in the background with a gently painted generic urban winter skyline in northern China. Keep the late winter snow, scarf, popcorn and lighting identical. No text.
```

### [去看海](TimelineRecords/images/story/coast.webp)

```text
Use case: illustration-story. A NEW standalone chapter from the same picture book. Preserve hand-painted gouache, detailed 2D film artwork, quality, charming watercolor texture, and airy vivid sunlit palette in this reference. Edge-to-edge LANDSCAPE 4:3, no borders. Totally different scene: a picturesque steep residential lane in Qingdao, China, looking downhill straight toward a brilliant sparkling ultramarine sea between golden stucco villas with red tiled roofs and leafy green trees. Low power lines streak diagonally against the clear blue sky, bright sun on whitewashed walls, blue hydrangeas and small pink flowers by garden walls. In the midground one charming compact pastel turquoise and ivory local bus going downhill, rear view. A bicycle with a wicker basket leans against a stone wall on the left in foreground. White sailboats on the sea. In the near distance two small, secondary figures walking hand in hand toward the sea on the sidewalk on the right: same pair of adults with her white dress and straw hat red ribbon, his white shirt navy trousers brown satchel. The road, garden walls and trees are the focus, figures are tiny, about one-sixth of image height. Exquisite, inviting, a warm travel journal moment, airy shadows and saturated colors. No lettering, no text, no logos, no signs, no interface, no typography.
```

### [日落与回信](TimelineRecords/images/story/letter.webp)

```text
Use case: illustration-story. NEW wide 16:9 landscape final spread of the same illustrated book. Use this image for the couple's clothing, illustration style and delicate watercolor/gouache texture ONLY. New image is an evocative panoramic view across the sea towards sunset at dusk, in rich ink, warm coral, peach and apricot luminous orange, fading to lavender and indigo blue at top, gentle lantern lights in the distance. Soft golden light. Put the subjects on RIGHT at 74% across the canvas: the SAME lovely tiny couple, seen from behind, now sitting side by side on a warm stone sea wall overlooking the sea. The woman rests her head on his shoulder. No hat on her head. The straw hat with red ribbon is BESIDE HER on the sea wall. He wears white and navy, she has a long white skirt, fluttering in the evening breeze. A lighthouse on a headland in the far distance on right with golden beacon glowing. Glittering lights of a small bay on far right. Tiny fishing boat. Gentle sleepy water catches a glowing path of sunset reflections toward their feet, and the sun, low on the horizon, is to their LEFT around 59% across. Silhouettes of a few wildflowers blow at bottom. Atmospheric and emotional. Leave the LEFT 46% absolutely calm and serene with simple dreamy warm peach sky and quiet water, no details, for an envelope graphic to be overlaid later. Pair of characters in the RIGHT third, must be small in frame (one third of frame height) to show the vastness of the sky. No actual envelope in illustration. No borders, no logo, no type, no words, no UI.
```

</details>
