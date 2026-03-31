import { useEffect, useRef, useState } from 'react'

export const useParallax = (speed = 0.5) => {
  const elementRef = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return

      const rect = elementRef.current.getBoundingClientRect()
      const scrollPosition = window.pageYOffset
      const elementTop = rect.top + scrollPosition

      const distance = scrollPosition - elementTop
      const offsetValue = distance * speed

      setOffset(offsetValue)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return [elementRef, offset]
}
