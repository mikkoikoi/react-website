import { servicesData } from '../../data/services'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const Services = () => {
  return (
    <Section id="services" bgColor="bg-white">
      <SectionTitle
        title={servicesData.sectionTitle}
        subtitle={servicesData.sectionSubtitle}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {servicesData.services.map((service, index) => (
          <AnimatedSection
            key={service.id}
            animation={index % 2 === 0 ? 'slide-right' : 'slide-left'}
            delay={100}
          >
            <div className="bg-slate-50 rounded-xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 h-full">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-center text-slate-700">
                    <svg
                      className="w-5 h-5 text-slate-900 mr-2 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}

export default Services
