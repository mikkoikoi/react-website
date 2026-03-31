import { featuresData } from '../../data/features'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import AnimatedSection from '../ui/AnimatedSection'

const Features = () => {
  return (
    <Section id="features" bgColor="bg-white">
      <SectionTitle
        title={featuresData.sectionTitle}
        subtitle={featuresData.sectionSubtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {featuresData.features.map((feature, index) => (
          <AnimatedSection
            key={feature.id}
            animation="fade-up"
            delay={index * 100}
          >
            <Card className="h-full">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}

export default Features
