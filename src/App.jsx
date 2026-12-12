import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import BlogPost from './pages/BlogPost'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const node = document.getElementById(id)
      if (node) {
        window.setTimeout(() => node.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40)
        return
      }
    }
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:postId" element={<BlogPost />} />
      </Routes>
    </>
  )
}
