import { aboutData } from '../../data/about'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const FeatureIcon = ({ type }) => {
  const icons = {
    torii: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2 5h20v2H2zm2 2v2h2v13h2V9h8v13h2V9h2V7zm3 0h10v1H7z"/>
      </svg>
    ),
    ramen: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
      </svg>
    ),
    lantern: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 13v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ),
    heart: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    ),
  }
  return icons[type] || icons.heart
}

const About = () => {
  return (
    <Section id="about" bgColor="bg-wood-900">
      <SectionTitle
        title={aboutData.sectionTitle}
        subtitle={aboutData.sectionSubtitle}
        dark
      />

      {/* Story paragraph */}
      <AnimatedSection animation="fade-up">
        <p className="text-center text-tatami-300 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
          {aboutData.story}
        </p>
      </AnimatedSection>

      {/* Content cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {aboutData.content.map((item, index) => (
          <AnimatedSection
            key={item.id}
            animation="fade-up"
            delay={index * 100}
          >
            <div className="bg-wood-800/50 backdrop-blur-sm rounded-xl p-8 border border-wood-700/50 hover:border-torii-600/50 transition-all duration-300 h-full group">
              <h3 className="text-xl font-bold text-tatami-100 mb-4 group-hover:text-torii-400 transition-colors font-display">
                {item.title}
              </h3>
              <p className="text-tatami-400 leading-relaxed">{item.text}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Feature icons */}
      <AnimatedSection animation="fade-up" delay={300}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {aboutData.features.map((feature) => (
            <div
              key={feature.id}
              className="text-center p-6 bg-wood-800/30 rounded-xl border border-wood-700/30 hover:border-lantern-500/30 transition-all duration-300 group"
            >
              <div className="text-torii-500 mb-3 flex justify-center group-hover:scale-110 transition-transform">
                <FeatureIcon type={feature.icon} />
              </div>
              <div className="text-sm md:text-base text-tatami-300 font-medium">
                {feature.label}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </Section>
  )
}

export default About
