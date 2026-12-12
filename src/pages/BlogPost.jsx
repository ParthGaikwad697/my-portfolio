import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import { motion, useReducedMotion } from 'framer-motion'
import { posts, site } from '../content'
import { FadeSlide } from '../components/Motion'
import DustField from '../components/DustField'
import ThemeToggle from '../components/ThemeToggle'
import { useTheme } from '../hooks/useTheme'

const ease = [0.22, 1, 0.36, 1]

export default function BlogPost() {
  const { postId } = useParams()
  const post = posts.find((entry) => entry.id === postId)
  const { theme, setTheme, cycleTheme, themes, meta, isLight } = useTheme()
  const reduce = useReducedMotion()
  const year = new Date().getFullYear()

  useEffect(() => {
    if (post) document.title = `${post.title} — ${site.name}`
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }, [post, reduce])

  if (!post) return <Navigate to="/#blog" replace />

  const currentIndex = posts.findIndex((entry) => entry.id === post.id)
  const previous = currentIndex > 0 ? posts[currentIndex - 1] : null
  const next = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink text-paper">
      <DustField
        density={isLight ? 10 : 16}
        mode={meta.dust}
        className={`fixed inset-0 z-0 ${isLight ? 'opacity-15' : 'opacity-25'}`}
      />

      <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-ink/75 backdrop-blur-xl">
        <Container maxWidth="md" className="flex items-center justify-between py-3.5">
          <Link to="/#blog" className="text-sm font-semibold text-fog transition hover:text-paper">
            ← Back to blog
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/" className="hidden text-sm text-fog transition hover:text-paper sm:inline">
              {site.name}
            </Link>
            <ThemeToggle theme={theme} themes={themes} onSelect={setTheme} onCycle={cycleTheme} />
          </div>
        </Container>
      </header>

      <main className="relative z-10 pb-20 pt-28 md:pb-24">
        <Container maxWidth="md">
          <FadeSlide>
            <p className="text-xs uppercase tracking-[0.12em] text-mint">{post.tags.join(' · ')}</p>
            <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-balance">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-fog">{post.date}</p>
            <p className="mt-6 text-base leading-relaxed text-fog md:text-lg">{post.summary}</p>
          </FadeSlide>

          <div className="mt-10 space-y-5 border-t border-line pt-10 text-base leading-relaxed text-fog md:text-lg">
            {post.body.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + index * 0.08, duration: 0.45, ease }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <Grid container spacing={2} className="mt-14 border-t border-line pt-8" component="nav" aria-label="More articles">
            <Grid size={{ xs: 12, sm: 6 }}>
              {previous ? (
                <Link
                  to={`/blog/${previous.id}`}
                  className="block h-full rounded-2xl border border-line bg-panel/70 p-5 transition hover:border-copper/40"
                >
                  <p className="text-xs uppercase tracking-[0.12em] text-fog">Previous</p>
                  <p className="mt-2 font-display text-lg font-semibold">{previous.title}</p>
                </Link>
              ) : null}
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              {next ? (
                <Link
                  to={`/blog/${next.id}`}
                  className="block h-full rounded-2xl border border-line bg-panel/70 p-5 text-left transition hover:border-copper/40 sm:text-right"
                >
                  <p className="text-xs uppercase tracking-[0.12em] text-fog">Next</p>
                  <p className="mt-2 font-display text-lg font-semibold">{next.title}</p>
                </Link>
              ) : null}
            </Grid>
          </Grid>
        </Container>
      </main>

      <footer className="relative z-10 border-t border-line py-8">
        <Container maxWidth="md" className="flex flex-col gap-2 text-sm text-fog md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <Link to="/#blog" className="font-semibold text-copper transition hover:text-paper">
            All articles
          </Link>
        </Container>
      </footer>
    </div>
  )
}
