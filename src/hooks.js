import { useEffect, useRef } from 'react'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Fades an element in once. Only elements still below the fold are hidden,
// so content is never invisible without JavaScript and nothing flashes on load.
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (reduced() || el.getBoundingClientRect().top < innerHeight) return
    el.classList.add('pre')
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      el.classList.remove('pre')
      io.disconnect()
    }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(el)
    return () => {
      io.disconnect()
      el.classList.remove('pre')
    }
  }, [])
  return ref
}

// Calls back with the scroll progress of an element (0–1), at most once per frame.
// pinned: 0 when its top meets the viewport top, 1 when its bottom meets the viewport bottom.
// otherwise: 0 at the page position where its top meets the viewport top, 1 once it has left.
export function useScrollProgress(onProgress, pinned) {
  const ref = useRef(null)
  const callback = useRef(onProgress)
  useEffect(() => {
    if (reduced()) return
    const el = ref.current
    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = el.getBoundingClientRect()
      const range = pinned ? height - innerHeight : height
      callback.current(range > 0 ? Math.min(1, Math.max(0, -top / range)) : 1, el)
    }
    const request = () => (frame ||= requestAnimationFrame(update))
    update()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
    }
  }, [pinned])
  return ref
}
