import type { ModuleId } from '@/types'

/** 动效资产注册表：motion-lib 全库 27 个元元素的唯一真源 */
export interface MotionAsset {
  id: string
  cn: string
  uses: string[]
  desc: string
  /** 语义分组：用于词条配对 */
  groups: string[]
}

export const MOTION_ASSETS: MotionAsset[] = [
  // ---- 首批 ----
  { id: 'v-swiss-ring', cn: '圆环滚动计数', uses: ['数据呈现', '滚动计数'], desc: '瑞士红圆环随数字滚动注水，宿主词条 v-swiss', groups: ['data', 'swiss'] },
  { id: 'odometer', cn: '翻牌计数器', uses: ['数据呈现', '滚动计数'], desc: '位间错峰滚动到位，末位高亮', groups: ['data', 'retro'] },
  { id: 'rank-bars', cn: '数据排名条', uses: ['数据呈现', '排名对比'], desc: '条生长+数值同步滚动，第一名强调色', groups: ['data'] },
  { id: 'quote-freeze', cn: '金句定格', uses: ['金句', '强调'], desc: '引号先行，逐行浮入，整体呼吸缩放', groups: ['text', 'warm'] },
  // ---- 第二批 ----
  { id: 'chapter-bar', cn: '章节进度条', uses: ['章节导航', '进度提示'], desc: '顶栏注水+章节标题淡入切换，节长自动归一', groups: ['packaging'] },
  { id: 'steps', cn: '步骤时间线', uses: ['流程讲解', '步骤拆解'], desc: '主线生长+节点依次点亮弹跳', groups: ['process'] },
  { id: 'pinboard', cn: '要点钉板', uses: ['要点罗列', '清单呈现'], desc: '卡片带图钉逐张落下，轻微旋转归位', groups: ['warm', 'list'] },
  { id: 'text-in', cn: '文字进场', uses: ['片头', '标题', '章节页'], desc: '逐字上浮+强调线生长+副题跟随', groups: ['text'] },
  // ---- 第三批 ----
  { id: 'gauge-dial', cn: '仪表盘指针', uses: ['数据呈现', '单值仪表'], desc: '指针缓动扫值+刻度渐亮+弧线注水', groups: ['data'] },
  { id: 'trend-line', cn: '趋势画线', uses: ['数据呈现', '趋势'], desc: '折线描画+面积渐显+末端圆点脉冲', groups: ['data'] },
  { id: 'progress-stack', cn: '堆叠注水条', uses: ['数据呈现', '构成占比'], desc: '多段依次注水，窄段标签自动上移', groups: ['data'] },
  { id: 'big-number', cn: '大数字跳切', uses: ['数据呈现', '强调'], desc: '数字冲屏收敛+辉光+字距归位', groups: ['data', 'impact'] },
  // ---- 第四批 ----
  { id: 'funnel', cn: '漏斗转化', uses: ['数据呈现', '转化路径'], desc: '四层梯形收束+转化率标签', groups: ['data', 'process'] },
  { id: 'cycle', cn: '循环流转', uses: ['流程讲解', '闭环'], desc: '圆点绕轨+节点依次点亮', groups: ['process'] },
  { id: 'checklist', cn: '清单打勾', uses: ['要点罗列', '核对'], desc: '描边对勾依次画出+条目点亮', groups: ['list'] },
  { id: 'split-compare', cn: '分屏对比', uses: ['对比', '前后对照'], desc: '中线拉开+双侧标签同步揭示', groups: ['compare'] },
  { id: 'karaoke', cn: '卡拉OK字幕', uses: ['字幕', '跟读'], desc: '逐词放大高亮，阅读节奏可配', groups: ['text', 'music'] },
  { id: 'ghost-word', cn: '幽灵残字', uses: ['金句', '强调'], desc: '文字消散成粒子漂移，残影渐隐', groups: ['text', 'impact'] },
  { id: 'corner-bug', cn: '角标', uses: ['包装', '品牌露出'], desc: '角标滑入定位+呼吸微闪', groups: ['packaging'] },
  { id: 'logo-reveal', cn: 'Logo揭示', uses: ['片头', '品牌'], desc: '圆环描画+核心显现+辉光收尾', groups: ['packaging'] },
  // ---- 第五批 ----
  { id: 'flap-board', cn: '翻牌', uses: ['数据呈现', '标题'], desc: '机场翻牌一牌一字，错峰翻转', groups: ['retro', 'data'] },
  { id: 'wipe-wedge', cn: '楔形擦除', uses: ['转场', '揭示'], desc: '遮罩斜向推进再拉开', groups: ['transition'] },
  { id: 'bg-pan', cn: '背景推拉', uses: ['氛围', '场景底'], desc: '多层径向渐变缓慢推近或横移', groups: ['atmo'] },
  { id: 'pulse-ring', cn: '脉冲波纹', uses: ['焦点', '信号'], desc: '同心环错峰扩散+核心呼吸', groups: ['atmo', 'impact'] },
  { id: 'typewriter', cn: '打字机', uses: ['字幕', '旁白'], desc: '逐字打出+光标闪烁', groups: ['text', 'retro'] },
  { id: 'photo-stack', cn: '照片扇出', uses: ['灵感板', '集合'], desc: '卡片从叠放旋转扇开', groups: ['warm'] },
  { id: 'ticker', cn: '跑马灯', uses: ['包装', '资讯条'], desc: '横条无缝循环滚动', groups: ['packaging', 'street'] },
]

export function motionAsset(id: string): MotionAsset | undefined {
  return MOTION_ASSETS.find((a) => a.id === id)
}

/** 按模块推荐配对：词条语义 → 资产分组 */
export const MODULE_MOTION_GROUPS: Record<ModuleId, string[]> = {
  visual: ['text'],
  camera: ['packaging', 'transition'],
  narrative: ['process', 'text'],
  music: ['music', 'atmo'],
  creator: ['packaging', 'list'],
  type: ['text', 'data'],
}
