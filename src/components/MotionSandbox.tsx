import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '@/i18n'
import { ENTRIES } from '@/data/entries'
import { CHOREO_ENTRIES } from '@/data/typeChoreo'

export function MotionSandbox() {
  const lang = useLang()
  const typeEntries = useMemo(
    () => ENTRIES.filter((e) => CHOREO_ENTRIES.some((c) => c.id === e.id)),
    [],
  )
  const [entryId, setEntryId] = useState(typeEntries[0]?.id ?? 't-construct')
  const choreo = CHOREO_ENTRIES.find((c) => c.id === entryId)

  const iframeRef = useRef<HTMLIFrameElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [stageW, setStageW] = useState(0)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [duration, setDuration] = useState(0)
  const [cur, setCur] = useState(0)
  const raf = useRef<number | undefined>(undefined)
  const t0 = useRef(0)
  const elapsed = useRef(0)

  const entry = typeEntries.find((e) => e.id === entryId)

  /** 舞台等比缩放：画布固定 1920×1080，容器多宽就整体缩多少，完整露出 */
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setStageW(el.clientWidth))
    ro.observe(el)
    setStageW(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  const scale = stageW > 0 ? stageW / 1920 : 0

  /** 拉该词条的专属编排（film 协议纯函数，零补丁直接使用） */
  const buildSrcdoc = useCallback(async (): Promise<string> => {
    return fetch(`/motion-assets/type/${entryId}.html`).then((r) => {
      if (!r.ok) throw new Error('choreo not found: ' + entryId)
      return r.text()
    })
  }, [entryId])

  const playingRef = useRef(true)
  playingRef.current = playing
  const durationRef = useRef(0)

  /** 装配 iframe + 驱动播放：tick 自轮询 film 就绪 */
  useEffect(() => {
    let cancelled = false
    setReady(false)
    setCur(0)
    setDuration(0)
    durationRef.current = 0
    elapsed.current = 0
    t0.current = performance.now()
    buildSrcdoc().then((doc) => {
      if (cancelled || !iframeRef.current) return
      iframeRef.current.srcdoc = doc
    }).catch(() => {})

    const tick = () => {
      if (cancelled) return
      const win = iframeRef.current?.contentWindow as
        | (Window & { film?: { duration: number; frame(t: number): void } })
        | null
      const film = win?.film
      if (film) {
        if (!durationRef.current) {
          durationRef.current = film.duration
          setDuration(film.duration)
          setReady(true)
        }
        if (playingRef.current) {
          const t = (performance.now() - t0.current) / 1000 + elapsed.current
          const tt = t % film.duration
          if (t >= film.duration) {
            elapsed.current = 0
            t0.current = performance.now()
          }
          film.frame(tt)
          setCur(tt)
        }
      }
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => {
      cancelled = true
      cancelAnimationFrame(raf.current ?? 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buildSrcdoc])

  const onPlayPause = () => {
    if (playing) {
      elapsed.current += (performance.now() - t0.current) / 1000
      setPlaying(false)
    } else {
      t0.current = performance.now()
      setPlaying(true)
    }
  }

  const onSeek = (v: number) => {
    elapsed.current = v
    t0.current = performance.now()
    const win = iframeRef.current?.contentWindow as (Window & { film?: { frame(t: number): void } }) | null
    win?.film?.frame(v)
    setCur(v)
  }

  return (
    <section className="sandbox" id="motion-sandbox">
      <div className="family-group">
        <div className="family-label">
          {lang === 'zh' ? '动效试衣间' : 'Motion Fitting Room'}{' '}
          <span className="count">
            {lang === 'zh'
              ? `专属编排 ${CHOREO_ENTRIES.length}/13 · 全部完成`
              : `Bespoke choreography ${CHOREO_ENTRIES.length}/13, batched`}
          </span>
        </div>
        <p className="module-desc">
          {lang === 'zh'
            ? '每个排版词条有自己的动效编排：构成主义的斜切红黑、新粗野的硬块重砸、新中式的水墨盖章、像素字的逐格显影、杂志风的逐栏揭示、酸性的铬字扫描线、复古衬线的逐字盖章、手账的便签飞贴、日式杂志的竖排呼吸、解构海报的碎片重组——进出场严格来自示范图自己的文字与图形语言。选词条即看，13 个词条全部完成。'
            : 'Each typography entry has its own bespoke choreography, drawn strictly from its specimen’s language. all 13 entries live.'}
        </p>
      </div>

      <div className="sandbox-panel">
        <div className="sandbox-controls">
          <label>
            <span>{lang === 'zh' ? '排版词条' : 'Typography'}</span>
            <select value={entryId} onChange={(e) => setEntryId(e.target.value)}>
              {typeEntries.map((e) => (
                <option key={e.id} value={e.id}>{e.title}</option>
              ))}
            </select>
          </label>
          <div className="sandbox-traits" title={entry?.title}>
            {choreo && (
              <span className="sandbox-trait-chip">{lang === 'zh' ? choreo.note.zh : choreo.note.en}</span>
            )}
          </div>
        </div>

        <div className="sandbox-stage" ref={stageRef}>
          {scale > 0 && (
            <div className="sandbox-scale" style={{ height: Math.round(1080 * scale) }}>
              <div
                className="sandbox-canvas"
                style={{ transform: `scale(${scale})` }}
              >
                <iframe ref={iframeRef} title="motion sandbox" sandbox="allow-scripts allow-same-origin" />
              </div>
            </div>
          )}
          {!ready && <div className="sandbox-loading">{lang === 'zh' ? '装配中…' : 'Assembling…'}</div>}
        </div>

        <div className="sandbox-bar">
          <button type="button" onClick={onPlayPause}>{playing ? (lang === 'zh' ? '⏸ 暂停' : '⏸ Pause') : (lang === 'zh' ? '▶ 播放' : '▶ Play')}</button>
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.01}
            value={cur}
            onChange={(e) => onSeek(Number(e.target.value))}
          />
          <span className="sandbox-time">{cur.toFixed(1)} / {(duration || 0).toFixed(1)}s</span>
        </div>
      </div>
    </section>
  )
}
