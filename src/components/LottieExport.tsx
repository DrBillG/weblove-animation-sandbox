import { useEffect, useRef, useState } from 'react'
import type { AnimationItem } from 'lottie-web'
import './LottieExport.css'

const EXPORT_PATH = '/lottie/gift.json'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function LottieExport() {
  const stageRef = useRef<HTMLDivElement>(null)
  const wellRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<AnimationItem | null>(null)
  const visibleRef = useRef(false)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [reduced] = useState(prefersReducedMotion)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const preload = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true)
          preload.disconnect()
        }
      },
      { rootMargin: '250px 0px' },
    )
    const sight = new IntersectionObserver(([entry]) => {
      const on = Boolean(entry?.isIntersecting)
      visibleRef.current = on
      setVisible(on)
      const anim = animRef.current
      if (!anim || prefersReducedMotion()) return
      if (on) anim.play()
      else anim.pause()
    })

    preload.observe(stage)
    sight.observe(stage)
    return () => {
      preload.disconnect()
      sight.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!near || !wellRef.current) return
    let cancelled = false

    void import('lottie-web').then((mod) => {
      if (cancelled || !wellRef.current) return
      const anim = mod.default.loadAnimation({
        container: wellRef.current,
        renderer: 'svg',
        loop: !reduced,
        autoplay: false,
        path: EXPORT_PATH,
      })
      anim.addEventListener('enterFrame', () => {
        const host = stageRef.current
        if (host) host.dataset.frame = String(Math.round(anim.currentFrame))
      })
      anim.addEventListener('DOMLoaded', () => {
        if (cancelled) return
        setReady(true)
        if (reduced) {
          anim.goToAndStop(Math.max(0, anim.totalFrames - 1), true)
          return
        }
        if (visibleRef.current) anim.play()
      })
      anim.addEventListener('data_failed', () => {
        if (!cancelled) setFailed(true)
      })
      animRef.current = anim
    })

    return () => {
      cancelled = true
      animRef.current?.destroy()
      animRef.current = null
    }
  }, [near, reduced])

  const status = failed
    ? 'Export unavailable'
    : !ready
      ? 'Loading export'
      : reduced
        ? 'Reduced motion · last frame'
        : visible
          ? 'Playing live'
          : 'Paused · off-screen'

  return (
    <div
      className="lottie-stage"
      ref={stageRef}
      data-testid="export-stage"
      data-playback={
        ready ? (reduced ? 'frozen' : visible ? 'playing' : 'paused') : 'loading'
      }
    >
      <div className="lottie-stage-bar">
        <span>Lottie / vector export</span>
        <span className={visible && ready && !reduced ? 'is-live' : undefined} role="status">
          {status}
        </span>
      </div>
      <div
        className="lottie-well"
        ref={wellRef}
        role="img"
        aria-label="Live Lottie vector animation of a gift box"
      />
      {failed ? <p className="lottie-error">The export could not load.</p> : null}
    </div>
  )
}
