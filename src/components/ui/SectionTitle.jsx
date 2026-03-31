import AnimatedSection from './AnimatedSection'

const SectionTitle = ({ title, subtitle, centered = true, className = '', dark = false }) => {
  const alignmentClass = centered ? 'text-center' : 'text-left'

  return (
    <div className={`mb-12 md:mb-16 ${alignmentClass} ${className}`}>
      <AnimatedSection animation="fade-up">
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 font-display ${
          dark ? 'text-tatami-100' : 'text-wood-900'
        }`}>
          {title}
        </h2>
      </AnimatedSection>
      {subtitle && (
        <AnimatedSection animation="fade-up" delay={100}>
          <p className={`text-lg sm:text-xl max-w-2xl ${centered ? 'mx-auto' : ''} ${
            dark ? 'text-tatami-400' : 'text-wood-600'
          }`}>
            {subtitle}
          </p>
        </AnimatedSection>
      )}
    </div>
  )
}

export default SectionTitle
