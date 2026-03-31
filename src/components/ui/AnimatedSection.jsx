import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const AnimatedSection = ({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0
}) => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 })

  const animationClasses = {
    'fade-up': 'opacity-0 translate-y-8',
    'fade-in': 'opacity-0',
    'slide-left': 'opacity-0 -translate-x-8',
    'slide-right': 'opacity-0 translate-x-8',
  }

  const visibleClasses = 'opacity-100 translate-y-0 translate-x-0'

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? visibleClasses : animationClasses[animation]
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default AnimatedSection
