import { motion, useReducedMotion } from 'framer-motion'

const SHAPES = [
  { className: 'left-[6%] top-[18%] h-3 w-3 rounded-full bg-copper/70', delay: 0 },
  { className: 'right-[10%] top-[28%] h-3.5 w-3.5 rotate-45 border border-mint/70', delay: 0.4 },
  { className: 'left-[12%] bottom-[22%] h-2.5 w-2.5 rotate-45 bg-mint/60', delay: 0.8 },
  { className: 'right-[16%] bottom-[18%] h-4 w-4 rounded-full border border-copper/50', delay: 1.1 },
  { className: 'left-[48%] top-[12%] h-2 w-2 rounded-sm bg-blue-400/50', delay: 0.2 },
  { className: 'right-[28%] top-[62%] h-3 w-3 rounded-full bg-amber-300/40', delay: 1.4 },
]

export default function FloatingShapes({ className = '' }) {
  const reduce = useReducedMotion()

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {SHAPES.map((shape, index) => (
        <motion.span
          key={index}
          className={`absolute ${shape.className}`}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={
            reduce
              ? { opacity: 0.7 }
              : {
                  opacity: [0.35, 0.85, 0.35],
                  y: [0, -14, 0],
                  rotate: [0, 12, 0],
                }
          }
          transition={{
            duration: 5 + index * 0.4,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
