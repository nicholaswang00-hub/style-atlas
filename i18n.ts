import { createContext, useContext } from 'react'
import type { ModuleId } from '@/types'

export type Lang = 'zh' | 'en'

export const LangContext = createContext<Lang>('zh')
export const useLang = () => useContext(LangContext)

/* ---------- 界面通用文案 ---------- */
export const UI: Record<Lang, Record<string, string>> = {
  zh: {
    vol: 'VOL.07 · 扩充版',
    countSuffix: '词条 / 7 模块',
    tag: '创作对齐参考库',
    navAll: '全部',
    familyCount: '条',
    badgeDemo: '示范短片',
    badgePresenter: '口播示范',
    badgeVertical: '9:16 竖屏人设',
    diagramCaption: '机位-主体示意 · 循环动画',
    audioLabel: '20″ 样例',
    blockPrompt: 'Prompt · 英文提示词',
    blockNegative: 'Negative · 负面提示词（不要出现）',
    blockSuno: 'Suno Tags · 风格标签',
    blockScript: '脚本公式 · 可直接复制',
    blockOutline: '大纲模板',
    copyKeywords: '复制关键词',
    mood: '适用情绪：',
    works: '作品举例',
    related: '相近 →',
    compose: '＋ 拼搭',
    composed: '✓ 已入拼搭',
    slotEmpty: '待选',
    copyBrief: '复制完整创作简报',
    copyCn: '复制中文速记',
    clear: '清空',
    remove: '移除',
    share: '↗ 分享词条',
    shareCopied: '✓ 链接已复制',
    feedbackTitle: '意见反馈',
    feedbackDesc: '哪个词条对你最有用？希望增加什么风格？告诉我们。',
    feedbackSurvey: '填写问卷（微信可开）→',
    feedbackIssue: 'GitHub Issues →',
    motionLibrary: '动效资产库',
    motionLibraryEn: 'Motion Asset Library',
    motionGroupLabel: '动效资产',
    motionDesc: '27 个参数化动效元元素：每个都是「改 CONFIG 数值即换皮」的纯代码资产，可直接进 OpenFilm 时间轴。按用途挑：先想「这条片子要干什么活」，再点卡片看动效。',
    motionUsedBy: '个词条在用',
    motionBatch: '进货批次',
    icpLicense: '沪ICP备2026058359号-1',
    policeLicense: '沪公网安备31011502408582号',
    heatStrip: '本周热门',
    sortHeat: '按热度',
    sortDefault: '默认排序',
  },
  en: {
    vol: 'VOL.07 · Expanded',
    countSuffix: 'entries · 7 modules',
    tag: 'A Creative Alignment Reference',
    navAll: 'All',
    familyCount: '',
    badgeDemo: 'Demo clip',
    badgePresenter: 'Presenter demo',
    badgeVertical: '9:16 vertical persona',
    diagramCaption: 'Camera–subject diagram · looping',
    audioLabel: '20″ sample',
    blockPrompt: 'Prompt · copy-ready',
    blockNegative: 'Negative prompt (avoid)',
    blockSuno: 'Suno-style tags',
    blockScript: 'Script formula · copy-ready',
    blockOutline: 'Outline template',
    copyKeywords: 'Copy keywords',
    mood: 'Mood: ',
    works: 'Examples',
    related: 'Similar →',
    compose: '＋ Add to brief',
    composed: '✓ In brief',
    slotEmpty: 'empty',
    copyBrief: 'Copy full brief',
    copyCn: 'Copy CN summary',
    clear: 'Clear',
    remove: 'Remove ',
    share: '↗ Share entry',
    shareCopied: '✓ Link copied',
    feedbackTitle: 'Feedback',
    feedbackDesc: 'Which entry helped you most? What styles should we add? Tell us.',
    feedbackSurvey: 'Take the survey →',
    feedbackIssue: 'GitHub Issues →',
    motionLibrary: 'Motion Asset Library',
    motionLibraryEn: '动效资产库',
    motionGroupLabel: 'Motion Assets',
    motionDesc: '27 parameterized motion meta-elements — pure-code assets where swapping CONFIG values reskins the look, ready to drop onto an OpenFilm timeline. Pick by job: decide what the clip must do, then tap a card to see it move.',
    motionUsedBy: 'entries use this',
    motionBatch: 'Batch',
    icpLicense: '沪ICP备2026058359号-1',
    policeLicense: '沪公网安备31011502408582号',
    heatStrip: 'Trending this week',
    sortHeat: 'By heat',
    sortDefault: 'Default',
  },
}

/* ---------- 家族英文名 ---------- */
export const FAMILY_EN: Record<string, string> = {
  手绘动画: 'Hand-Drawn Animation',
  绘画质感: 'Painting & Texture',
  经典设计: 'Classic Design',
  摄影与电影: 'Photography & Film',
  数字与科幻: 'Digital & Sci-Fi',
  景别: 'Shot Size',
  角度: 'Angles',
  运镜: 'Movement',
  时间与特效: 'Time & Effects',
  构图: 'Composition',
  组合运镜: 'Combo Moves',
  景深与焦点: 'Depth & Focus',
  经典骨架: 'Classic Frameworks',
  时间结构: 'Time Structures',
  伏笔与悬念: 'Setup & Suspense',
  视角与声音: 'Perspective & Voice',
  古典与舞曲: 'Classical & Dance',
  爵士家族: 'Jazz Family',
  电子: 'Electronic',
  民族与世界: 'Folk & World',
  氛围: 'Ambient',
  人设口播: 'Personas',
  形式套路: 'Format Formulas',
  经典配色: 'Classic Palettes',
  排版流派: 'Typography Styles',
}

/* ---------- 模块描述与拼搭标签 ---------- */
export const MODULE_DESC_EN: Record<ModuleId, string> = {
  visual:
    'Each style = a sample image of the same subject + copy-ready English prompt + negative prompt + keywords. Same protagonist, same composition — style differences at a glance.',
  camera:
    'Each shot/move = demo clip or sample still + prompt formula + suitable moods; classic entries add a camera–subject diagram animation. Feel the motion first, then read the setup; combo moves at the end are for appreciation, without diagrams.',
  narrative:
    'Each structure = a beat flow + a fill-in-the-blank outline + film/novel examples. Not a literature class — blueprint skeletons.',
  music:
    'Each genre = a playable 20-second AI sample + Suno-style tags. For aligning on the “feel”, not for final use.',
  creator:
    'Short-video creator personas and content formulas in 9:16. Each entry carries a copy-ready script formula: hook placement, cut timing, caption style.',
  type:
    'Static typography sets the order of a frame; motion brings it alive. Typography schools up top, 27 parameterized motion assets below — pick by job.',
}

export const COMPOSE_LABEL_EN: Record<ModuleId, string> = {
  visual: 'Style',
  camera: 'Camera',
  narrative: 'Story',
  music: 'Music',
  creator: 'Persona',
  type: 'Type & Motion',
}

/* ---------- 词条英文短字段（第一期：点评 + 关键词） ---------- */
export const ENTRY_EN: Record<string, { tagline?: string; keywords?: string[] }> = {
  /* ===== 06 色彩与光影 ===== */
  'c-morandi': {
    tagline: 'The king of muted palettes: pinks, greens and beiges veiled in a grey haze — quiet, premium, works for interiors and portraits alike.',
    keywords: ['muted tones', 'dusty palette', 'grey haze', 'matte texture', 'quiet elegance'],
  },
  /* ===== 07 字体与排版 ===== */
  't-neobrut': {
    tagline: 'Thick black outlines + saturated color clashes + hard shadows — deliberately raw and punchy, the current darling of posters and web design.',
    keywords: ['neo-brutalism', 'thick outlines', 'color clash', 'hard shadows', 'bold typography'],
  },
  'c-macaron': {
    tagline: 'Sweeter than Morandi: cherry-blossom pink, mint, pale yellow and lavender — the go-to base for girly and bakery visuals.',
    keywords: ['pastel', 'macaron tones', 'sweet', 'light colors', 'dreamy'],
  },
  'c-dunhuang': {
    tagline: 'Stone green, ochre, vermilion and faded gold straight from the Mogao murals — a thousand years of refined oriental color clash.',
    keywords: ['mineral tones', 'ochre', 'vermilion', 'chinoiserie', 'fresco'],
  },
  'c-bluewhite': {
    tagline: 'One blue plus one white: the cobalt-and-blank aesthetics of blue-and-white porcelain — the ancestor of oriental minimalism.',
    keywords: ['cobalt blue', 'white space', 'oriental minimal', 'porcelain', 'elegant'],
  },
  'c-monet': {
    tagline: 'Painting light, not things: lavender shadows, broken golden sunlight and airy blue-greens — the fleeting palette of Impressionism.',
    keywords: ['impressionist', 'dappled light', 'lavender shadows', 'broken color', 'luminous'],
  },
  'c-blackgold': {
    tagline: 'Matte black with touches of gold leaf: the premium formula for real-estate, finance and gala posters — less gold, more class.',
    keywords: ['black and gold', 'luxury', 'gold accents', 'premium', 'dark elegance'],
  },
  'c-earth': {
    tagline: 'Camel, caramel, olive and terracotta: the safe bet for outdoor brands and autumn wardrobes — warm, reliable, flattering.',
    keywords: ['earth tones', 'camel', 'terracotta', 'autumn', 'outdoor'],
  },
  'c-neon': {
    tagline: 'Magenta plus cyan on deep purple-black: the standard formula of cyberpunk nights — it only works on a dark base.',
    keywords: ['cyberpunk', 'neon', 'magenta', 'cyan', 'night glow'],
  },
  'c-cream': {
    tagline: 'Milky white, oatmeal and light camel: a warm ladder of off-whites for home, wedding and skincare — softer than pure white.',
    keywords: ['cream', 'beige', 'oatmeal', 'warm white', 'gentle'],
  },
  'c-klein': {
    tagline: 'One blue built a brand: absolute pure International Klein Blue — a vast monochrome field is already a poster.',
    keywords: ['Klein blue', 'IKB', 'monochrome', 'avant-garde', 'single color'],
  },
  'c-mondrian': {
    tagline: 'Red, yellow, blue plus black lines on white: modernism in a grid — the first lesson of design and the ultimate order.',
    keywords: ['Mondrian', 'primaries', 'grid', 'De Stijl', 'geometry'],
  },
  'c-wabisabi': {
    tagline: 'A faded world of ash grey, clay, moss and weathered wood: the aesthetics of imperfection — the palette of tea rooms and zen spaces.',
    keywords: ['wabi-sabi', 'muted', 'patina', 'zen', 'imperfection'],
  },
  'c-candy': {
    tagline: 'Saturated sweetness: bubblegum pink, bright orange and icy blue clashing boldly — the energy source of snack, toy and variety-show visuals.',
    keywords: ['candy colors', 'high saturation', 'color clash', 'playful', 'vibrant'],
  },
  't-construct': {
    tagline: 'Red-black diagonals, photomontage and roaring slogan type: the propaganda-poster aesthetics that turns layout into a weapon.',
    keywords: ['constructivism', 'red black', 'diagonal', 'photomontage', 'propaganda'],
  },
  't-editorial': {
    tagline: 'Multi-column grids, kickers and pull quotes: the full craft chain of magazine typesetting — the orderliness of long-form content.',
    keywords: ['editorial', 'multi-column', 'pull quote', 'grid', 'magazine'],
  },
  't-pixel': {
    tagline: '8-bit pixel type plus a retro game palette: every letter countable in pixels — digital nostalgia in print form.',
    keywords: ['pixel', '8-bit', 'retro gaming', 'bitmap', 'nostalgic'],
  },
  't-slab': {
    tagline: 'Heavy slab-serif display letters with enamel-sign texture: the lettering of the American West — every glyph looks chiseled.',
    keywords: ['slab serif', 'signage', 'american', 'western', 'rustic'],
  },
  't-acid': {
    tagline: 'Chrome liquid type, gradient meshes and warped grids: the niche Gen-Z aesthetics beloved by music labels and streetwear brands.',
    keywords: ['acid design', 'Y2K', 'chrome', 'liquid type', 'subculture'],
  },
  't-jeditorial': {
    tagline: 'Vertical mixed with horizontal columns, full-bleed photos sliced into bands, tiny ruby annotations: the breathing rhythm of Tokyo street magazines.',
    keywords: ['japanese editorial', 'vertical text', 'magazine', 'ruby text', 'breathing space'],
  },
  't-typewriter': {
    tagline: 'Monospace letters with uneven ink, black-and-red ribbon text, stained and creased paper: the atmosphere machine for writers and detective stories.',
    keywords: ['typewriter', 'manuscript', 'monospace', 'vintage', 'noir'],
  },
  't-handletter': {
    tagline: 'Marker-pen letters, arrow sticky notes and little doodles: an unguarded notebook honesty that maximizes cover-photo approachability.',
    keywords: ['hand-lettering', 'doodle', 'marker', 'sticky notes', 'friendly'],
  },
  't-deconstruct': {
    tagline: 'Tear the grid apart: tilted, stacked, bleeding typography out of control — the sharp weapon of architecture and avant-garde fashion posters.',
    keywords: ['deconstructivism', 'fractured grid', 'tilted', 'stacked', 'chaos'],
  },
  't-blackletter': {
    tagline: 'The heavy-metal bloodline of Fraktur: church manuscripts and band logos share the same alphabet.',
    keywords: ['blackletter', 'gothic', 'metal', 'medieval', 'ornate'],
  },
  't-cnvertical': {
    tagline: 'Vertical Chinese columns, a big red seal and generous blank: ancient book layout meets the modern poster — the contemporary oriental narrative.',
    keywords: ['vertical text', 'chinese characters', 'seal stamp', 'oriental', 'modern classic'],
  },
  't-grunge': {
    tagline: 'Dirty ink, misregistered photocopies and torn edges: the raw authenticity of underground zines — rebellion needs no polish.',
    keywords: ['grunge', 'xerox', 'punk zine', 'distressed', 'DIY'],
  },
  /* ===== 画面风格 ===== */
  'v-ghibli': {
    tagline: 'The synonym for hand-painted anime backgrounds: watercolor nature, gentle light, healing pastoral.',
    keywords: ['watercolor', 'hand-painted', 'natural light', 'pastoral healing'],
  },
  'v-storybook': {
    tagline: 'Children’s picture-book texture: soft pastel washes, gentle outlines, warm and innocent.',
    keywords: ['pastel', 'fine outlines', 'childlike', 'soft'],
  },
  'v-makoto': {
    tagline: 'Skies and light pushed to the extreme: god rays, lens flare, saturated blue-gold contrast.',
    keywords: ['volumetric light', 'lens flare', 'sky', 'high saturation'],
  },
  'v-toon': {
    tagline: 'Bold black outlines + flat cel colors: the playful geometry of 1950s UPA limited animation.',
    keywords: ['bold outlines', 'flat colors', 'retro cartoon', 'geometric'],
  },
  'v-inkanim': {
    tagline: 'The signature craft of Shanghai Animation: splashed-ink landscapes in motion, meaning in the empty space.',
    keywords: ['splashed ink', 'rice-paper voids', 'SAFS', 'poetic mood'],
  },
  'v-cel': {
    tagline: '1990s cel animation: hard-edged shadows, inked outlines, late-Showa nostalgia.',
    keywords: ['cel', 'hard shadows', 'film grain', 'retro anime'],
  },
  'v-crayon': {
    tagline: 'Kindergarten strokes: a wobbly crayon sun, healing for the whole world.',
    keywords: ['waxy texture', 'naive', 'doodle', 'innocence'],
  },
  'v-impress': {
    tagline: 'Monet’s broken brushstrokes: catching a moment of light as colors tremble on canvas.',
    keywords: ['broken strokes', 'dappled light', 'plein air', 'oil paint'],
  },
  'v-ukiyoe': {
    tagline: 'Hokusai’s waves and Hiroshige’s blues: woodblock layers, a world per print.',
    keywords: ['woodblock print', 'flat color blocks', 'indigo', 'Edo'],
  },
  'v-inkfree': {
    tagline: 'Idea before brush: a mountain in three strokes — spirit matters more than likeness.',
    keywords: ['xieyi', 'five ink tones', 'qi rhythm', 'blank space'],
  },
  'v-pointil': {
    tagline: 'Seurat’s scientific romance: ten thousand pure-color dots that blend in your eye.',
    keywords: ['pure dots', 'optical mixing', 'Seurat', 'shimmer'],
  },
  'v-impasto': {
    tagline: 'Van Gogh’s swirling strokes: paint piled thick, emotion growing out of texture.',
    keywords: ['impasto', 'palette knife', 'swirl strokes', 'intense'],
  },
  'v-gongbi': {
    tagline: 'The restraint of Song academy painting: fine-line drawing, mineral colors, silk texture.',
    keywords: ['fine lines', 'mineral pigments', 'silk scroll', 'Song style'],
  },
  'v-artdeco': {
    tagline: '1920s luxury geometry: symmetry, gold on dark green, radiating sunbursts.',
    keywords: ['geometric symmetry', 'gold lines', 'sunburst', 'vintage poster'],
  },
  'v-bauhaus': {
    tagline: 'Form follows function: red-yellow-blue primaries, circle-triangle-square, grid rationality.',
    keywords: ['primary colors', 'geometric grid', 'modernism', 'poster'],
  },
  'v-memphis': {
    tagline: 'The playful rebellion of the 80s: squiggles, terrazzo, pastel clashes — a postmodern party.',
    keywords: ['squiggles', 'color clash', '80s', 'postmodern'],
  },
  'v-pop': {
    tagline: 'Lichtenstein’s Ben-Day dots: comic primaries, screen print, a carnival of mass imagery.',
    keywords: ['halftone dots', 'screen print', 'comic primaries', 'pop culture'],
  },
  'v-swiss': {
    tagline: 'The grid is order: sans-serif type, mathematical white space, one red dot says it all.',
    keywords: ['grid system', 'sans-serif', 'white space', 'rationalism'],
  },
  'v-minimal': {
    tagline: 'Less is more: one tiny figure, one whole empty world.',
    keywords: ['negative space', 'two-tone', 'solitude', 'Japanese minimal'],
  },
  'v-wes': {
    tagline: 'Compulsively symmetrical framing + pastel vintage props: storybook order.',
    keywords: ['perfect symmetry', 'pastel', 'vintage props', 'fairytale'],
  },
  'v-tealorange': {
    tagline: 'The Hollywood grade: warm skin against cool teal shadows — instant cinema.',
    keywords: ['cinematic grade', 'warm-cool contrast', 'widescreen', 'rim light'],
  },
  'v-film': {
    tagline: 'Half-stop overexposed sunlight, soft pastels, 35mm grain: quiet everyday poetry.',
    keywords: ['overexposed', 'film grain', 'pastel', 'everyday'],
  },
  'v-bwdoc': {
    tagline: 'Magnum monochrome: the decisive moment, stories living in the grain.',
    keywords: ['high contrast', 'film grain', 'decisive moment', 'Magnum'],
  },
  'v-golden': {
    tagline: 'One hour before sunset: gold-rimmed silhouettes, lens flare as a free filter.',
    keywords: ['rim light', 'lens flare', 'warm amber', 'cinematic'],
  },
  'v-filmleak': {
    tagline: 'Expired-film accidents: red light leaks, ghosted double exposures — flaws as style.',
    keywords: ['light leak', 'double exposure', 'expired film', 'imperfection'],
  },
  'v-cyberpunk': {
    tagline: 'Rainy neon metropolis: magenta vs cyan, holographic signs, wet reflective streets.',
    keywords: ['neon', 'rainy night', 'magenta-cyan', 'hologram'],
  },
  'v-clay': {
    tagline: 'Aardman-style handmade warmth: fingerprints still on the clay, adorably clumsy.',
    keywords: ['handmade', 'clay texture', 'stop motion', 'miniature set'],
  },
  'v-isometric': {
    tagline: 'A miniature world from a 45° god view: clean gradients, vector-level precision.',
    keywords: ['isometric 45°', 'miniature', 'clean gradient', '3D illustration'],
  },
  'v-pixel': {
    tagline: 'A world built block by block: 16-bit romance, the grainier the deeper.',
    keywords: ['16-bit', 'retro game', 'dithering', 'dot matrix'],
  },
  'v-lowpoly': {
    tagline: 'Landscapes built from triangles: angular tenderness, the indie-game aesthetic.',
    keywords: ['triangles', 'flat shading', 'pastel', 'indie game'],
  },
  'v-glitch': {
    tagline: 'The broken frame is the beauty: RGB splits, pixel sorting, data collapse.',
    keywords: ['RGB split', 'pixel sorting', 'data corruption', 'cyber glitch'],
  },
  'v-noir': {
    tagline: 'Hard B&W light, venetian-blind shadows, curling fog: 1940s crime-drama lighting is instant suspense.',
    keywords: ['black & white', 'hard light', 'high contrast', 'noir', 'shadows'],
  },
  'v-vaporwave': {
    tagline: 'Pink-cyan gradient skies, scanline suns, chrome grid floors: cyber-nostalgia for the 80s, sickly sweet retro-future.',
    keywords: ['vaporwave', 'pastel', 'retro-future', 'grid', 'neon'],
  },
  'v-mucha': {
    tagline: 'Circular halo, floral vine borders, flowing contour lines: Art Nouveau elegance — the eternal poster classic.',
    keywords: ['Art Nouveau', 'ornate border', 'halo', 'flat', 'elegant'],
  },
  'v-fauvism': {
    tagline: 'Color without reason: saturated pure pigment slapped on wild, accuracy surrendered to emotion.',
    keywords: ['Fauvism', 'high saturation', 'wild brushwork', 'pure color', 'expression'],
  },
  'v-bluegreen': {
    tagline: 'Azurite and malachite layered on silk: the mineral brilliance of A Thousand Li of Rivers and Mountains.',
    keywords: ['blue-green', 'shanshui', 'mineral pigment', 'Chinese painting', 'heavy color'],
  },
  'v-opart': {
    tagline: 'Black-and-white waves that move on their own: precise geometry fools the eye — stare too long and it spins.',
    keywords: ['Op Art', 'optical illusion', 'black & white', 'geometry', 'vertigo'],
  },
  'v-surreal': {
    tagline: 'Floating rocks, doors in the sky, impossible light: dreams painted to photoreal standards.',
    keywords: ['surreal', 'dream', 'floating', 'paradox', 'mystery'],
  },
  'v-steampunk': {
    tagline: 'Brass gears, riveted airships, gaslight glow: the romantic fantasy of a Victorian industrial revolution.',
    keywords: ['steampunk', 'brass', 'gears', 'airships', 'Victorian'],
  },
}

Object.assign(ENTRY_EN, {
  /* ===== 镜头语言 ===== */
  'c-establishing': {
    tagline: 'A figure small as a bean: sets the world and scale — loneliness and epicness both live here.',
    keywords: ['epic', 'world-setting', 'tiny figure'],
  },
  'c-closeup': {
    tagline: 'Right in the face: emotion lives in the eyes, background melts into color blocks.',
    keywords: ['in-your-face', 'shallow DOF', 'amplified emotion'],
  },
  'c-lowangle': {
    tagline: 'Camera below eye level looking up: the subject looms tall, powerful — or threatening.',
    keywords: ['looking up', 'towering', 'power'],
  },
  'c-dutch': {
    tagline: 'Tilt the frame 15–45°: the world loses balance, and the viewer’s heart tilts with it.',
    keywords: ['tilted frame', 'off-balance', 'unease'],
  },
  'c-orbit': {
    tagline: 'The camera circles the subject, who stays centered while the background flows.',
    keywords: ['orbit', '360°', 'centered subject'],
  },
  'c-handheld': {
    tagline: 'Walk with the subject: breathing shake turns the viewer into a companion.',
    keywords: ['tracking', 'breathing shake', 'documentary'],
  },
  'c-dollyzoom': {
    tagline: 'The Vertigo classic: dolly and zoom in opposite directions — subject frozen, background warps.',
    keywords: ['Hitchcock', 'vertigo', 'warped background'],
  },
  'c-slowmo': {
    tagline: 'Time syrup at 120fps: stretches one second of action into ten seconds of emotion.',
    keywords: ['high frame rate', 'time stretch', 'detail'],
  },
  'c-bullettime': {
    tagline: 'The Matrix: time freezes while the camera alone orbits through the air.',
    keywords: ['frozen time', 'orbit effect', 'The Matrix'],
  },
  'c-timelapse': {
    tagline: 'Clouds sprint, light sweeps the land: an hour compressed into five seconds.',
    keywords: ['time compression', 'cloud flow', 'sweeping light'],
  },
  'c-symmetry': {
    tagline: 'Split down the central axis: order, ritual — or unsettling perfection.',
    keywords: ['central axis', 'mirror', 'one-point perspective'],
  },
  'c-frame': {
    tagline: 'Doors, windows, arches as natural frames: the eye is guided, the story gains depth.',
    keywords: ['frame in frame', 'foreground frame', 'layering'],
  },
  'c-combo-rise': {
    tagline: 'Low angle + vertical rise: from the feet up to mid-air, the giant becomes a dot in the landscape.',
    keywords: ['low angle', 'vertical rise', 'reveal'],
  },
  'c-combo-orbit': {
    tagline: 'Orbit + crane up + tilt down: spin and rise at once, pulling person and valley into one frame.',
    keywords: ['orbit', 'ascend', 'top-down finish'],
  },
  'c-combo-arc': {
    tagline: 'Follow behind, then arc to the front: one shot completes the “companion → conversationalist” shift.',
    keywords: ['follow', 'arc to front', 'POV shift'],
  },
  'c-topdown': {
    tagline: 'Camera straight overhead: the land becomes a map, a person on the ridge shrinks to a chess piece.',
    keywords: ['top-down', 'overhead', 'god view', 'map feel'],
  },
  'c-fpv': {
    tagline: 'A drone racing low at full throttle: radial motion blur in your face, first-person adrenaline maxed out.',
    keywords: ['FPV', 'fly-through', 'speed', 'motion blur'],
  },
  'c-telephoto': {
    tagline: '300mm pulls the far mountains to your nose: ridges pressed into planes, space ironed flat.',
    keywords: ['telephoto', 'compression', 'layered', 'atmospheric slicing'],
  },
  'c-whippan': {
    tagline: 'The camera snaps sideways: the whole frame stretches into horizontal speed lines, the subject flashes past.',
    keywords: ['whip pan', 'speed lines', 'kinetic', 'transition feel'],
  },
  'c-pov': {
    tagline: 'The lens lives on your body: backpack straps and an outstretched hand in frame — the audience stands on the summit for you.',
    keywords: ['POV', 'first-person', 'immersion', 'subjective camera'],
  },
  'c-shallowdof': {
    tagline: 'The f/0.95 trick: focus bites only the subject while everything else melts into creamy bokeh.',
    keywords: ['shallow DOF', 'bokeh', 'out of focus', 'wide aperture'],
  },
  'c-highangle': {
    tagline: 'The camera looks steeply down: the world grows vast, the person shrinks to a dot on the path.',
    keywords: ['high angle', 'looking down', 'smallness', 'oppressive'],
  },
  'c-wormeye': {
    tagline: "Camera on the ground looking straight up: the person towers, the sky presses down like a dome.",
    keywords: ["worm's-eye view", 'looking up', 'ground level', 'exaggeration'],
  },
  'c-tilt': {
    tagline: 'The lens pivots on its vertical axis: from the ground at your feet to the peak — a mountain rises in seconds.',
    keywords: ['tilt', 'vertical pan', 'reveal', 'ceremony'],
  },
  'c-truck': {
    tagline: 'The camera slides sideways in step with the subject: the mountains stream past like a conveyor belt.',
    keywords: ['truck shot', 'tracking', 'lateral', 'dolly'],
  },
  'c-crane': {
    tagline: 'A jib arm lifts the lens up and down: from the clouds down to eye level, the world enlarges layer by layer.',
    keywords: ['crane', 'jib', 'rise and fall', 'aerial'],
  },
  'c-zoom': {
    tagline: 'Zooming in from a fixed spot: space compresses into a tunnel, the eye driven straight into the center.',
    keywords: ['zoom', 'push in', 'compression', 'tunnel view'],
  },
  'c-medium': {
    tagline: 'Framed at the waist: person and scenery each yield a step — the narrative default.',
    keywords: ['medium shot', 'waist up', 'narrative', 'baseline'],
  },
  'c-ecu': {
    tagline: 'An eye fills the whole frame: snowy peaks reflected in the iris, emotion magnified to the pore.',
    keywords: ['extreme close-up', 'eye', 'macro', 'emotion'],
  },
  'c-longtake': {
    tagline: 'One unbroken take, no cuts: time flows uninterrupted, immersion stretched to its longest.',
    keywords: ['long take', 'one shot', 'continuous', 'immersive'],
  },
  'c-silhouette': {
    tagline: 'Light behind, detail gone: the person is a pure outline — and the emotion is fullest.',
    keywords: ['silhouette', 'backlit', 'outline', 'poetic'],
  },
  'c-full': {
    tagline: 'Head to toe in frame: the person is complete and the scenery still fits — the backbone of action scenes.',
    keywords: ['full shot', 'head to toe', 'action', 'baseline'],
  },
  'c-eyelevel': {
    tagline: 'Camera at eye height: no flattery, no pressure — the most honest angle, meeting the character as an equal.',
    keywords: ['eye level', 'neutral', 'honest', 'flat angle'],
  },
  'c-dolly': {
    tagline: 'The camera glides forward on tracks: space is consumed breath by breath, floating movement built in.',
    keywords: ['dolly', 'push in', 'tracks', 'floating'],
  },
  'c-steadicam': {
    tagline: 'The stabilizer filters out heartbeat: long intimate tracking shots glide over rough ground, person and lens flowing as one.',
    keywords: ['steadicam', 'tracking', 'glide', 'flowing'],
  },
  'c-roll': {
    tagline: 'The frame spins a full 360° around its axis: the world tumbles upside down and back — dizziness as narrative.',
    keywords: ['camera roll', '360 spin', 'upside down', 'dizzying'],
  },
  'c-freeze': {
    tagline: 'The image locks at the decisive instant: time is paused, only the story keeps moving.',
    keywords: ['freeze frame', 'time stop', 'suspended', 'instant'],
  },
  'c-doubleexpo': {
    tagline: 'Two images share one frame: memory and reality overlaid in a single silhouette.',
    keywords: ['double exposure', 'superimposition', 'overlay', 'memory'],
  },
  'c-ots': {
    tagline: 'Looking past one shoulder at the other: the confrontation and intimacy of dialogue live in this shoulder line.',
    keywords: ['over-the-shoulder', 'dialogue', 'confrontation', 'perspective'],
  },
  'c-leading': {
    tagline: 'Roads, bridges and rails all become lines: the eye is escorted straight to the subject’s feet.',
    keywords: ['leading lines', 'converging', 'perspective', 'visual path'],
  },
  'c-deepfocus': {
    tagline: 'Every plane stays sharp: the foreground hand and the distant peaks equally clear — blocking made visible.',
    keywords: ['deep focus', 'deep depth of field', 'staging', 'layers'],
  },
  'c-twoshot': {
    tagline: 'Two people in one frame: talking, facing off, or walking together — the relationship speaks from the shared frame.',
    keywords: ['two shot', 'shared frame', 'dialogue', 'relationship'],
  },
  'c-insert': {
    tagline: 'Cut from the master into a detail: a bootlace, a dial, a letter — the insert presses emphasis for the story.',
    keywords: ['insert shot', 'cutaway', 'detail close-up', 'emphasis'],
  },
  'c-voyeur': {
    tagline: 'Watching from behind branches or a window crack: the subject never knows, and the viewer is made the peeper.',
    keywords: ['voyeur shot', 'hidden camera', 'obscured foreground', 'tension'],
  },
  'c-windshield': {
    tagline: 'The road seen through a windshield: the dashboard pinned to the bottom edge, the world unfolding inside the glass.',
    keywords: ['windshield view', 'dashboard frame', 'frame within frame', 'road movie'],
  },
  'c-drop': {
    tagline: 'Plunging straight down from high altitude toward the subject: the ground rushes up and the viewer’s stomach drops.',
    keywords: ['vertical dive', 'top-down plunge', 'drone', 'zero gravity'],
  },
  'c-cloudpierce': {
    tagline: 'The camera dives into the clouds and bursts out: in the moment they part, the valley is seen for the first time.',
    keywords: ['cloud pierce', 'reveal', 'aerial', 'breakthrough'],
  },
  'c-split': {
    tagline: 'One frame sliced into panels, each running its own scene: three storylines racing in the same second.',
    keywords: ['split screen', 'juxtaposition', 'simultaneity', 'multi-thread'],
  },
  'c-mirror': {
    tagline: 'The waterline photocopies the world: the traveler walks above, the reflection below — hard to tell which side is real.',
    keywords: ['reflection', 'symmetry', 'waterline', 'two worlds'],
  },
  'c-daynight': {
    tagline: 'In a single shot the sun sets and stars rise: time smuggled into one continuous frame.',
    keywords: ['day to night', 'time-lapse feel', 'passage of time', 'one take'],
  },
  'c-softfocus': {
    tagline: 'Deliberately not sharp: the silhouette wrapped in a halo of light, like looking at the past through memory.',
    keywords: ['soft focus', 'halation', 'diffusion', 'nostalgia'],
  },
  /* ===== 叙事结构 ===== */
  'n-hero': { tagline: 'Campbell’s mythic skeleton: an ordinary soul called, tested, and returning with the treasure.' },
  'n-threeact': { tagline: 'Setup–confrontation–resolution: Hollywood’s unshaken century-old foundation.' },
  'n-savecat': { tagline: '15 beats down to the page number: assembly-line precision for screenwriting.' },
  'n-pixar': { tagline: 'Six blanks tell a whole story: Once upon a time… Every day… Until…' },
  'n-loop': { tagline: 'The hero is trapped in the same day, finding the break-out variable through endless retries.' },
  'n-flashback': { tagline: 'Start at the ending or climax, then rewind to “how did we get here”.' },
  'n-countdown': { tagline: 'Strap a ticking bomb to the story: everything must happen before the deadline.' },
  'n-chronicle': { tagline: 'Drift down the river of time: a chapter a year, watching people changed by the years.' },
  'n-chekhov': { tagline: 'A gun on the wall in Act One must fire in Act Three — every detail echoes.' },
  'n-info-gap': { tagline: 'The audience knows the bomb under the table; the characters don’t — suspense is asymmetry.' },
  'n-macguffin': { tagline: 'Everyone chases a thing — and what the thing is doesn’t matter at all.' },
  'n-twist': { tagline: 'The last five minutes overturn everything: looking back, every frame was a clue.' },
  'n-kishotenketsu': { tagline: 'The East-Asian four-part form: no conflict needed — after the twist, everything is re-read.' },
  'n-freytag': { tagline: 'A climbing chart of dramatic tension: rise, peak, fall — the five-act arc for tragedy.' },
  'n-storycircle': { tagline: 'Eight steps in a ring: leave the comfort zone, return home changed.' },
  'n-parallel': { tagline: 'Storylines advance in turns and detonate each other where they meet.' },
  'n-reverse': { tagline: 'Told backwards from the end: suspense shifts from “what happens” to “why did it happen”.' },
  'n-frame': { tagline: 'A story within a story: the outer teller frames the inner legend — the telling itself is theatre.' },
  'n-redherring': { tagline: 'Deliberate false leads: let the audience guess wrong with total confidence.' },
  'n-bomb': { tagline: 'Hitchcock’s rule: when the audience knows the bomb under the table, small talk becomes agony.' },
  'n-narratortrick': { tagline: 'The narration never lies — it just doesn’t tell all: the viewpoint itself is the trick.' },
  'n-unreliable': { tagline: 'The storyteller is lying, forgetting, or mad — truth must be pried from the cracks.' },
  'n-rashomon': { tagline: 'One event, four tellings — everyone casts themselves as the good guy.' },
  'n-fourthwall': { tagline: 'The character suddenly looks into the lens: you’re not a bystander, you’re an accomplice.' },
})

Object.assign(ENTRY_EN, {
  /* ===== 音乐风格 ===== */
  'm-waltz': {
    tagline: 'A strict 3/4 spinning dance: strings go “boom-cha-cha”, Vienna-hall elegance.',
    keywords: ['triple meter', 'strings', 'ballroom', 'spinning'],
  },
  'm-neoclassical': {
    tagline: 'A whisper of felt piano: more silence than notes, emotion rising in the quiet.',
    keywords: ['felt piano', 'negative space', 'string swell', 'restrained'],
  },
  'm-swing': {
    tagline: '1930s big band: walking bass + brass hits — your feet can’t sit still.',
    keywords: ['big band', 'walking bass', 'brass', 'danceable'],
  },
  'm-bossa': {
    tagline: 'Dusk on a Rio beach: nylon-guitar syncopation, soft as a sea breeze.',
    keywords: ['nylon guitar', 'syncopation', 'Brazil', 'laid-back'],
  },
  'm-jazzfunk': {
    tagline: '70s fusion: slap bass + wah guitar + Rhodes — a groove party.',
    keywords: ['groove', 'slap bass', 'fusion', 'retro'],
  },
  'm-synthwave': {
    tagline: 'An 80s neon night drive: analog synth arpeggios + gated-reverb snare.',
    keywords: ['analog synth', 'neon', 'night drive', 'retro-future'],
  },
  'm-vaporwave': {
    tagline: 'Slowed-down 80s mall muzak: warbling tape, empty shopping centers, nostalgic haze.',
    keywords: ['slowed samples', 'retro-future', 'lo-fi', 'dreamy'],
  },
  'm-deephouse': {
    tagline: 'A 122 BPM late-night hypnosis: four-on-the-floor + warm bassline, poolside groove.',
    keywords: ['4/4 kick', 'bassline', 'late night', 'groove'],
  },
  'm-lofi': {
    tagline: 'Vinyl crackle + lazy jazz-piano loops: the king of study-session BGM.',
    keywords: ['vinyl noise', 'jazz piano', 'lazy', 'companion'],
  },
  'm-guochao': {
    tagline: 'Guzheng and dizi samples meet 808 bass: modern hip-hop on Chang’an Avenue.',
    keywords: ['guzheng sample', '808', 'folk fusion', 'street'],
  },
  'm-celtic': {
    tagline: 'Tin whistle and fiddle jigs: bonfire energy in an Irish pub.',
    keywords: ['tin whistle', 'fiddle', 'jig', 'tavern'],
  },
  'm-darkambient': {
    tagline: 'Sub-bass rumbles and metallic echoes: no melody, only approaching unease.',
    keywords: ['low frequency', 'drone', 'oppressive', 'suspense'],
  },
  'm-baroque': {
    tagline: 'A crisp harpsichord chase: ornaments like dewdrops, not one blurred.',
    keywords: ['harpsichord', 'ornaments', 'dance rhythm', 'courtly'],
  },
  'm-tango': {
    tagline: 'The push and pull of the bandoneón: come-hither and go-yonder, menace in every step.',
    keywords: ['bandoneón', 'dramatic', 'push-pull', 'Buenos Aires'],
  },
  'm-cooljazz': {
    tagline: 'Bebop served chilled: muted trumpet, relaxed and refined.',
    keywords: ['muted trumpet', 'brush drums', 'relaxed', 'West Coast'],
  },
  'm-dnb': {
    tagline: 'A 174 BPM breakbeat machine gun: bass rolling underfoot, hi-hats flying overhead.',
    keywords: ['breakbeat', 'rolling bass', 'liquid funk', 'high speed'],
  },
  'm-wafu': {
    tagline: 'One shakuhachi breath blows out a forest: more silence than sound, zen in the sparse.',
    keywords: ['shakuhachi', 'shamisen', 'pentatonic', 'blank space'],
  },
  'm-afrobeat': {
    tagline: 'Interlocking layers of percussion: when the brass shouts, the whole room dances.',
    keywords: ['polyrhythm', 'brass', 'groove', 'African percussion'],
  },
  'm-flamenco': {
    tagline: 'Rasgueado guitar like sudden rain, handclaps flickering bright and dark: Andalusian pride.',
    keywords: ['rasgueado', 'palmas', 'Phrygian mode', 'pride'],
  },
  'm-dreamambient': {
    tagline: 'Glowing pads drift slowly: like lying on a cloud hearing a distant choir.',
    keywords: ['pads', 'long reverb', 'floating', 'healing'],
  },
  'm-forest': {
    tagline: 'Birdsong, leaves and a stream as the band: an acoustic guitar gently sings along.',
    keywords: ['birdsong', 'nature sounds', 'acoustic guitar', 'morning'],
  },
  /* ===== 博主风格 ===== */
  'p-xiaozhang': {
    tagline: 'This site’s curator in person: an educator-lamplighter vibe — suit, glasses, gentle yet certain.',
    keywords: ['authority', 'case teaching', 'three-part structure', 'quotable close'],
  },
  'p-consultant': {
    tagline: 'The management consultant: one concept, one case breakdown, three takeaways.',
    keywords: ['concept→case→advice', 'text cards', '5-8s cuts'],
  },
  'p-coach': {
    tagline: 'No answers, only questions: three probing questions in a row to expose the viewer’s blind spot.',
    keywords: ['probing questions', 'revelation', 'homework', 'close-up'],
  },
  'p-finance': {
    tagline: 'Hot events + data charts + sharp opinions: be the audience’s “translator”.',
    keywords: ['news→data→opinion', 'charts', 'strong stance'],
  },
  'p-mentor': {
    tagline: 'First my own pitfall, then the method, then an embrace of the viewer’s feelings.',
    keywords: ['pitfall→method→empathy', 'warm light', 'radio vibe'],
  },
  'p-quotes': {
    tagline: 'No face needed: big-type aphorisms pop line by line to a drum-beat rhythm.',
    keywords: ['big text cards', 'drum beat', '2s per line', 'face at the end'],
  },
  'p-skit': {
    tagline: 'One person, two roles: management conflict as a 30-second office mini-drama.',
    keywords: ['dual roles', 'jump cuts', 'twist ending'],
  },
  'p-listicle': {
    tagline: '“3 methods” counted straight off: maximum information density, the save-rate king.',
    keywords: ['numbered list', 'high density', 'save-worthy'],
  },
  'p-whiteboard': {
    tagline: 'One whiteboard, one marker: draw while you talk, turning complex models into kid-simple diagrams.',
    keywords: ['draw-and-talk', 'framework diagrams', 'handwritten hook'],
  },
  'p-street': {
    tagline: 'Hand the mic to strangers: genuine reactions are the strongest content.',
    keywords: ['real reactions', 'montage', 'comment bait'],
  },
  'p-debate': {
    tagline: 'Fight yourself: 20 seconds per side — the friction is the watch-through rate.',
    keywords: ['pro vs con', 'split screen', 'pick-a-side'],
  },
})
