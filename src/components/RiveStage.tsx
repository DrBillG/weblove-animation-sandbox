import { useEffect, useRef, useState } from 'react'
import './RiveStage.css'

const RIVE_SRC = 'https://cdn.rive.app/animations/vehicles.riv'
const STATE_MACHINE = 'bumpy'

type RiveHandle = {
  play: () => void
  pause: () => void
  cleanup: () => void
}

export function RiveStage() {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const handleRef = useRef<RiveHandle | null>(null)
  const visibleRef = useRef(false)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [reduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const preload = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true)
          preload.disconnect()
        }
      },
      { rootMargin: '200px 0px' },
    )
    const sight = new IntersectionObserver(([entry]) => {
      const on = Boolean(entry?.isIntersecting)
      visibleRef.current = on
      setVisible(on)
      const rive = handleRef.current
      if (!rive || reduced) return
      if (on) rive.play()
      else rive.pause()
    })

    preload.observe(host)
    sight.observe(host)
    return () => {
      preload.disconnect()
      sight.disconnect()
    }
  }, [reduced])

  useEffect(() => {
    if (!near || !canvasRef.current) return
    let cancelled = false

    void import('@rive-app/canvas').then(({ Alignment, Fit, Layout, Rive }) => {
      if (cancelled || !canvasRef.current) return
      const instance = new Rive({
        src: RIVE_SRC,
        canvas: canvasRef.current,
        autoplay: false,
        stateMachines: STATE_MACHINE,
        layout: new Layout({
          fit: Fit.Contain,
          alignment: Alignment.Center,
        }),
        onLoad: () => {
          if (cancelled) return
          instance.resizeDrawingSurfaceToCanvas()
          window.addEventListener('resize', () => {
            instance.resizeDrawingSurfaceToCanvas()
          })
          setReady(true)
          if (reduced) {
            instance.pause()
            return
          }
          if (visibleRef.current) instance.play()
        },
        onLoadError: () => {
          if (!cancelled) setFailed(true)
        },
      })
      handleRef.current = {
        play: () => instance.play(),
        pause: () => instance.pause(),
        cleanup: () => instance.cleanup(),
      }
    })

    return () => {
      cancelled = true
      handleRef.current?.cleanup()
      handleRef.current = null
    }
  }, [near, reduced])

  const status = failed
    ? 'Export unavailable'
    : !ready
      ? 'Loading Rive'
      : reduced
        ? 'Reduced motion · paused'
        : visible
          ? 'Playing live'
          : 'Paused · off-screen'

  return (
    <div
      className="rive-stage"
      ref={hostRef}
      data-testid="rive-stage"
      data-playback={
        ready ? (reduced ? 'frozen' : visible ? 'playing' : 'paused') : 'loading'
      }
    >
      <div className="rive-stage-bar">
        <span>Rive / state machine</span>
        <span className={visible && ready && !reduced ? 'is-live' : undefined} role="status">
          {status}
        </span>
      </div>
      <canvas
        ref={canvasRef}
        className="rive-canvas"
        width={640}
        height={360}
        aria-label="Live Rive animation"
      />
      {failed ? <p className="rive-error">The Rive file could not load.</p> : null}
      <p className="rive-credit">
        Sample file <code>vehicles.riv</code> from Rive, CC BY. Pause when you
        scroll it away.
      </p>
    </div>
  )
}
