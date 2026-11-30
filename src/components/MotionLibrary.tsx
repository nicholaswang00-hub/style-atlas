import { useEffect, useMemo, useRef } from 'react'
import { useLang, UI } from '@/i18n'
import { MOTION_ASSETS } from '@/data/motionAssets'
import { ENTRIES } from '@/data/entries'

/** 批次标签（与进货记录一致） */
const BATCH: Record<string, string> = {
  'v-swiss-ring': '1', odometer: '1', 'rank-bars': '1', 'quote-freeze': '1',
  'chapter-bar': '2', steps: '2', pinboard: '2', 'text-in': '2',
  'gauge-dial': '3', 'trend-line': '3', 'progress-stack': '3', 'big-number': '3',
  funnel: '4', cycle: '4', checklist: '4', 'split-compare': '4',
  karaoke: '4', 'ghost-word': '4', 'corner-bug': '4', 'logo-reveal': '4',
  'flap-board': '5', 'wipe-wedge': '5', 'bg-pan': '5', 'pulse-ring': '5',
  typewriter: '5', 'photo-stack': '5', ticker: '5',
}

/** 用途分组（用户按「干什么活」挑动效） */
const USE_GROUPS: { zh: string; en: string; members: string[] }[] = [
  {
    zh: '数据呈现', en: 'Data',
    members: ['v-swiss-ring', 'odometer', 'rank-bars', 'gauge-dial', 'trend-line', 'progress-stack', 'funnel', 'big-number', 'flap-board'],
  },
  {
    zh: '流程与结构', en: 'Process & Structure',
    members: ['steps', 'cycle', 'checklist', 'chapter-bar', 'photo-stack'],
  },
  {
    zh: '文字与字幕', en: 'Text & Captions',
    members: ['text-in', 'quote-freeze', 'karaoke', 'typewriter', 'ghost-word'],
  },
  {
    zh: '包装与品牌', en: 'Packaging & Brand',
    members: ['corner-bug', 'logo-reveal', 'ticker', 'pinboard'],
  },
  {
    zh: '转场与氛围', en: 'Transition & Ambience',
    members: ['wipe-wedge', 'bg-pan', 'pulse-ring', 'split-compare'],
  },
]

function MotionCard({ id, cn, uses, usedBy, lang }: {
  id: string; cn: string; uses: string[]; usedBy: number; lang: 'zh' | 'en'
}) {
  const t = UI[lang]
  const ref = useRef<HTMLVideoElement>(null)

  // 进入视口才播放，离开即暂停：27 个视频不同时解码
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([item]) => {
        if (item.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <article className="motion-card">
      <div className="motion-media">
        <video ref={ref} src={`/assets/motion/${id}.mp4`} muted loop playsInline preload="auto" />
      </div>
      <div className="motion-info">
        <div className="motion-title-row">
          <span className="motion-cn">{cn}</span>
          <span className="motion-id">{id}</span>
        </div>
        <div className="motion-tags">
          {uses.map((u) => (
            <span className="motion-chip" key={u}>{u}</span>
          ))}
        </div>
        <div className="motion-meta">
          <span>
            {usedBy} {t.motionUsedBy} · {t.motionBatch} {BATCH[id]}
          </span>
        </div>
      </div>
    </article>
  )
}

export function MotionLibrary() {
  const lang = useLang()
  const t = UI[lang]

  const usedBy = useMemo(() => {
    const map = new Map<string, number>()
    for (const e of ENTRIES) {
      for (const m of e.motion ?? []) map.set(m.asset, (map.get(m.asset) ?? 0) + 1)
    }
    return map
  }, [])

  const assetById = useMemo(() => new Map(MOTION_ASSETS.map((a) => [a.id, a])), [])

  return (
    <section className="motion-section" id="motion-library">
      <div className="family-group motion-family">
        <div className="family-label">
          {lang === 'zh' ? t.motionGroupLabel : 'Motion Assets'}{' '}
          <span className="count">
            {MOTION_ASSETS.length} {t.familyCount}
          </span>
        </div>
        <p className="module-desc motion-desc">{lang === 'zh' ? t.motionDesc : t.motionDescEn}</p>
      </div>

      {USE_GROUPS.map((g) => (
        <div className="family-group" key={g.zh}>
          <div className="family-label">
            {lang === 'zh' ? g.zh : g.en}{' '}
            <span className="count">
              {g.members.length} {t.familyCount}
            </span>
          </div>
          <div className="motion-grid">
            {g.members.map((id) => {
              const a = assetById.get(id)
              if (!a) return null
              return (
                <MotionCard
                  key={id}
                  id={a.id}
                  cn={a.cn}
                  uses={a.uses}
                  usedBy={usedBy.get(id) ?? 0}
                  lang={lang}
                />
              )
            })}
          </div>
        </div>
      ))}
    </section>
  )
}
