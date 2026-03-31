import { eventsData } from '../../data/events'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'
import Button from '../ui/Button'

const EventIcon = ({ type }) => {
  const icons = {
    recurring: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    ongoing: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    special: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
    community: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  }
  return icons[type] || icons.recurring
}

const Events = () => {
  return (
    <Section id="events" bgColor="bg-wood-800">
      <SectionTitle
        title={eventsData.sectionTitle}
        subtitle={eventsData.sectionSubtitle}
        dark
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {eventsData.events.map((event, index) => (
          <AnimatedSection
            key={event.id}
            animation="fade-up"
            delay={index * 100}
          >
            <div className={`relative rounded-xl p-6 h-full transition-all duration-300 ${
              event.highlight
                ? 'bg-gradient-to-br from-torii-600 to-torii-700 text-white'
                : 'bg-wood-700/50 border border-wood-600/50 hover:border-torii-600/50'
            }`}>
              {event.highlight && (
                <div className="absolute top-3 right-3">
                  <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">
                    Featured
                  </span>
                </div>
              )}

              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                event.highlight ? 'bg-white/20' : 'bg-torii-600/20'
              }`}>
                <span className={event.highlight ? 'text-white' : 'text-torii-500'}>
                  <EventIcon type={event.type} />
                </span>
              </div>

              <h3 className={`text-xl font-bold mb-2 ${
                event.highlight ? 'text-white' : 'text-tatami-100'
              }`}>
                {event.title}
              </h3>

              <p className={`mb-4 leading-relaxed ${
                event.highlight ? 'text-white/90' : 'text-tatami-400'
              }`}>
                {event.description}
              </p>

              <div className={`inline-flex items-center text-sm font-medium ${
                event.highlight ? 'text-white/80' : 'text-lantern-400'
              }`}>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {event.schedule}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* CTA */}
      <AnimatedSection animation="fade-up" delay={400}>
        <div className="text-center bg-wood-700/30 rounded-xl p-8 border border-wood-600/30">
          <p className="text-tatami-300 text-lg mb-4">{eventsData.cta.text}</p>
          <Button href={eventsData.cta.href} primary>
            {eventsData.cta.buttonLabel}
          </Button>
        </div>
      </AnimatedSection>
    </Section>
  )
}

export default Events
