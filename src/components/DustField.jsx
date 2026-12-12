import { useMemo } from 'react'

export default function DustField({ density = 28, className = '', mode = 'mixed' }) {
  const grains = useMemo(() => {
    return Array.from({ length: density }, (_, i) => {
      const kind =
        mode === 'stars' ? 'star' : mode === 'fire' ? 'fire' : i % 5 === 0 ? 'star' : i % 3 === 0 ? 'fire' : 'dust'

      if (kind === 'star') {
        return {
          id: i,
          kind,
          left: (i * 41) % 100,
          top: (i * 29) % 100,
          size: 1.2 + (i % 3) * 0.7,
          delay: ((i * 0.37) % 6).toFixed(2),
          duration: 2.4 + (i % 4) * 0.6,
          color: i % 2 === 0 ? '#e8f0ff' : '#9ec5ff',
          opacity: 0.35 + (i % 4) * 0.12,
        }
      }

      if (kind === 'fire') {
        return {
          id: i,
          kind,
          left: (i * 37) % 100,
          size: 1.6 + (i % 3) * 0.8,
          delay: ((i * 0.51) % 7).toFixed(2),
          duration: 5 + (i % 5),
          drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 16)),
          color: i % 2 === 0 ? '#ff5a1f' : '#ffb347',
          opacity: 0.35 + (i % 3) * 0.12,
        }
      }

      return {
        id: i,
        kind: 'dust',
        left: (i * 37) % 100,
        size: 1 + (i % 3) * 0.5,
        delay: ((i * 0.47) % 8).toFixed(2),
        duration: 7 + (i % 6),
        drift: (i % 2 === 0 ? 1 : -1) * (8 + (i % 18)),
        color: i % 2 === 0 ? '#93c5fd' : '#2dd4bf',
        opacity: 0.22 + (i % 4) * 0.08,
      }
    })
  }, [density, mode])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {grains.map((grain) =>
        grain.kind === 'star' ? (
          <span
            key={grain.id}
            className="star-twinkle absolute rounded-full"
            style={{
              left: `${grain.left}%`,
              top: `${grain.top}%`,
              width: grain.size,
              height: grain.size,
              background: grain.color,
              opacity: grain.opacity,
              animationDelay: `${grain.delay}s`,
              animationDuration: `${grain.duration}s`,
              boxShadow: `0 0 ${grain.size * 2}px ${grain.color}`,
            }}
          />
        ) : (
          <span
            key={grain.id}
            className="dust-grain absolute rounded-full"
            style={{
              left: `${grain.left}%`,
              width: grain.size,
              height: grain.size,
              background: grain.color,
              opacity: grain.opacity,
              animationDelay: `${grain.delay}s`,
              animationDuration: `${grain.duration}s`,
              '--dust-x': `${grain.drift}px`,
              boxShadow: grain.kind === 'fire' ? `0 0 ${grain.size * 2.5}px ${grain.color}` : 'none',
            }}
          />
        ),
      )}
    </div>
  )
}
