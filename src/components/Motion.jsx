import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export function FadeSlide({
  children,
  className,
  delay = 0,
  direction = 'up',
  once = true,
  amount = 0.35,
  as = 'div',
  ...rest
}) {
  const reduce = useReducedMotion()
  const offset = direction === 'left' ? { x: -36, y: 0 } : direction === 'right' ? { x: 36, y: 0 } : { x: 0, y: 28 }
  const Component = motion[as] || motion.div

  if (reduce) {
    return (
      <Component className={className} {...rest}>
        {children}
      </Component>
    )
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...offset, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, amount }}
      transition={{ duration: 0.7, delay, ease }}
      {...rest}
    >
      {children}
    </Component>
  )
}

export function Stagger({ children, className, delay = 0 }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.09, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, direction = 'up' }) {
  const reduce = useReducedMotion()
  const offset = direction === 'left' ? { x: -24, y: 0 } : direction === 'right' ? { x: 24, y: 0 } : { x: 0, y: 22 }

  return (
    <motion.div
      className={className}
      variants={
        reduce
          ? undefined
          : {
              hidden: { opacity: 0, ...offset, filter: 'blur(5px)' },
              show: {
                opacity: 1,
                x: 0,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration: 0.65, ease },
              },
            }
      }
    >
      {children}
    </motion.div>
  )
}

export function HoverLift({ children, className, href, ...rest }) {
  const reduce = useReducedMotion()
  const Component = href ? motion.a : motion.div

  return (
    <Component
      href={href}
      className={className}
      whileHover={reduce ? undefined : { y: -4, transition: { duration: 0.25 } }}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      {...rest}
    >
      {children}
    </Component>
  )
}
