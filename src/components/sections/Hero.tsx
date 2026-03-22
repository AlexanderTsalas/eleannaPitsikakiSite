'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ChevronDown } from 'lucide-react'

// ---------------------------------------------------------------------------
// Jazz Wave Canvas — animated sound-wave lines inspired by ECM/jazz aesthetics
// ---------------------------------------------------------------------------
function JazzWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let t = 0

    const gold = { r: 201, g: 169, b: 110 } // #C9A96E

    function resize() {
      if (!canvas) return
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx!.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    function draw() {
      if (!canvas || !ctx) return
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight

      ctx.clearRect(0, 0, W, H)

      // Draw 7 overlapping sine waves — jazz improvisation layering
      const waves = [
        { amp: 28, freq: 0.012, speed: 0.018, phase: 0,      alpha: 0.22, width: 1.2 },
        { amp: 18, freq: 0.020, speed: 0.025, phase: 1.2,    alpha: 0.15, width: 0.8 },
        { amp: 40, freq: 0.008, speed: 0.012, phase: 2.4,    alpha: 0.28, width: 1.8 },
        { amp: 12, freq: 0.030, speed: 0.040, phase: 3.6,    alpha: 0.10, width: 0.6 },
        { amp: 24, freq: 0.015, speed: 0.022, phase: 0.7,    alpha: 0.18, width: 1.4 },
        { amp: 35, freq: 0.010, speed: 0.016, phase: 1.8,    alpha: 0.32, width: 2.0 },
        { amp: 16, freq: 0.025, speed: 0.033, phase: 4.2,    alpha: 0.12, width: 0.9 },
      ]

      waves.forEach((wave, i) => {
        // Vertical offset — spread waves across bottom half of hero
        const centerY = H * (0.55 + i * 0.035)

        ctx.beginPath()
        ctx.moveTo(0, centerY)

        for (let x = 0; x <= W; x += 2) {
          // Combine two sine harmonics for jazz-like irregularity
          const y =
            centerY +
            Math.sin(x * wave.freq + t * wave.speed + wave.phase) * wave.amp +
            Math.sin(x * wave.freq * 2.3 + t * wave.speed * 0.7 + wave.phase + 1) * (wave.amp * 0.3)
          ctx.lineTo(x, y)
        }

        // Gradient from gold to transparent
        const grad = ctx.createLinearGradient(0, 0, W, 0)
        grad.addColorStop(0,   `rgba(${gold.r},${gold.g},${gold.b},0)`)
        grad.addColorStop(0.2, `rgba(${gold.r},${gold.g},${gold.b},${wave.alpha})`)
        grad.addColorStop(0.8, `rgba(${gold.r},${gold.g},${gold.b},${wave.alpha})`)
        grad.addColorStop(1,   `rgba(${gold.r},${gold.g},${gold.b},0)`)

        ctx.strokeStyle = grad
        ctx.lineWidth = wave.width
        ctx.stroke()
      })

      // Subtle gold particle dots — notes in the air
      if (t % 3 < 1) {
        const px = (Math.sin(t * 0.11) * 0.5 + 0.5) * W
        const py = H * 0.6 + Math.cos(t * 0.17) * 60
        ctx.beginPath()
        ctx.arc(px, py, 1.2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${gold.r},${gold.g},${gold.b},0.4)`
        ctx.fill()
      }

      t += 1
      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(animId)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export function Hero() {
  const t = useTranslations('hero')

  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section
      className="relative w-full overflow-hidden bg-ink"
      style={{ height: '100svh' }}
      aria-label="Hero"
    >
      {/* Artist portrait — right-anchored, blended into dark bg */}
      <div className="absolute inset-0 flex items-end justify-end">
        <div
          className="relative h-full w-full md:w-2/3 lg:w-1/2"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 35%, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%, black 80%, transparent 100%)',
          }}
        >
          <Image
            src="/images/eleanna-hero.jpg"
            alt="Eleanna Pitsikaki — Qanun Artist"
            fill
            className="object-cover object-right"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          {/* Bottom-to-top dark fade so name sits cleanly over photo */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, #0D0C0A 0%, rgba(13,12,10,0.6) 30%, rgba(13,12,10,0.1) 70%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Full overlay — left side kept dark for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(105deg, rgba(13,12,10,0.97) 0%, rgba(13,12,10,0.85) 40%, rgba(13,12,10,0.2) 70%, transparent 100%)',
        }}
      />

      {/* Jazz wave animation */}
      <JazzWave />

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {/* Content — left-aligned, refined */}
      <div className="relative z-10 flex flex-col justify-center h-full px-8 lg:px-20 max-w-3xl">
        {/* Eyebrow */}
        <p
          className="font-mono text-xs tracking-[0.4em] uppercase text-gold mb-6 animate-fade-in"
          style={{ animationDelay: '0.2s', opacity: 0 }}
        >
          {t('subtitle')}
        </p>

        {/* Name */}
        <h1
          className="font-display leading-[0.9] tracking-tight text-cream animate-fade-up"
          style={{
            fontSize: 'clamp(3.5rem, 9vw, 8rem)',
            animationDelay: '0.4s',
            opacity: 0,
          }}
        >
          Eleanna
          <br />
          <span className="text-gold italic">Pitsikaki</span>
        </h1>

        {/* Gold rule */}
        <div
          className="mt-8 mb-6 w-12 h-px bg-gold animate-fade-in"
          style={{ animationDelay: '0.8s', opacity: 0 }}
        />

        {/* Tagline */}
        <p
          className="font-body text-sm text-muted tracking-wide leading-relaxed animate-fade-in max-w-xs"
          style={{ animationDelay: '1.0s', opacity: 0 }}
        >
          Qanun · Frankfurt&nbsp;&amp;&nbsp;Crete
          <br />
          <span className="text-gold/70">Silver Award — Global Music Awards</span>
        </p>
      </div>

      {/* Scroll cue */}
      <button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-muted hover:text-gold transition-colors cursor-pointer"
        aria-label={t('scrollCue')}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">
          {t('scrollCue')}
        </span>
        <ChevronDown size={18} strokeWidth={1.5} className="animate-bounce" />
      </button>
    </section>
  )
}
