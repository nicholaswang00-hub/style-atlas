// 排版词条专属动效编排登记表：已完成的词条才有入口（逐批扩充，3 个一批）
export const CHOREO_ENTRIES: { id: string; note: { zh: string; en: string } }[] = [
  { id: 't-construct', note: { zh: '斜切红黑 · 楔块与双斜带扫入', en: 'Diagonal wedge & bands' } },
  { id: 't-neobrut', note: { zh: '硬边色块 · 单字重砸', en: 'Hard blocks & letter slam' } },
  { id: 't-cnvertical', note: { zh: '水墨晕染 · 竖行题诗 · 盖章落印', en: 'Ink wash, verse columns, seal stamp' } },
  { id: 't-pixel', note: { zh: '像素溶解显影 · 逐跳入场 · PRESS START', en: 'Pixel dissolve, stepped pops' } },
  { id: 't-editorial', note: { zh: '翻页打开 · 栏目逐栏揭示', en: 'Page flip, column by column' } },
  { id: 't-acid', note: { zh: '铬字色差聚合 · 扫描线 · 时间码', en: 'Chromatic merge, scanlines, timestamp' } },
  { id: 't-slab', note: { zh: '徽章圆揭烙下 · 衬线逐字盖章', en: 'Badge circle reveal, letterpress stamps' } },
  { id: 't-blackletter', note: { zh: '烛火初燃 · 画框点亮 · 铭文自中线揭示', en: 'Candle rise, frame lit, inscription sweep' } },
  { id: 't-grunge', note: { zh: '复印扫描 · 光带过纸 · 碳粉落定成页', en: 'Photocopy scan, toner fixes in print' } },
  { id: 't-typewriter', note: { zh: '案卷誊录 · 逐行打字 · 咖啡渍与钢笔圈注', en: 'Case-file typing, coffee ring and circled line' } },
  { id: 't-handletter', note: { zh: '便签飞贴 · 手写字浮起 · 圈注画圆收尾', en: 'Sticky notes slap on, circled finish' } },
  { id: 't-jeditorial', note: { zh: '写真带铺开 · 竖排右起揭示 · 列间呼吸', en: 'Photo band, right-to-left columns, breathing' } },
  { id: 't-deconstruct', note: { zh: '碎片磁吸归位 · 故障抖动 · 心跳一沉', en: 'Shards snap back, glitch, heartbeat dip' } },
]

export const hasChoreo = (id: string) => CHOREO_ENTRIES.some((e) => e.id === id)
