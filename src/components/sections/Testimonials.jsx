import { testimonialsData } from '../../data/testimonials'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const Testimonials = () => {
  return (
    <Section id="reviews" bgColor="bg-tatami-50">
      <SectionTitle
        title={testimonialsData.sectionTitle}
        subtitle={testimonialsData.sectionSubtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {testimonialsData.testimonials.map((testimonial, index) => (
          <AnimatedSection
            key={testimonial.id}
            animation="fade-up"
            delay={index * 100}
          >
            <div className="bg-white rounded-xl p-6 shadow-sm border border-tatami-100 hover:shadow-md transition-all duration-300 h-full flex flex-col">
              {/* Rating stars */}
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-lantern-500 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Review content */}
              <p className="text-wood-700 mb-4 leading-relaxed flex-1">
                "{testimonial.content}"
              </p>

              {/* Reviewer info */}
              <div className="pt-4 border-t border-tatami-100">
                <p className="font-semibold text-wood-900">
                  {testimonial.name}
                </p>
                <p className="text-sm text-torii-600">{testimonial.dish}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}

export default Testimonials
