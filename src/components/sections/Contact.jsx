import { contactData } from '../../data/contact'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const ContactIcon = ({ type }) => {
  const icons = {
    location: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    phone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    instagram: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  }
  return icons[type] || icons.location
}

const Contact = () => {
  return (
    <Section id="contact" bgColor="bg-wood-900">
      <SectionTitle
        title={contactData.sectionTitle}
        subtitle={contactData.sectionSubtitle}
        dark
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Contact Info */}
        <AnimatedSection animation="fade-up">
          <div className="bg-wood-800/50 rounded-xl p-8 border border-wood-700/50 h-full">
            <h3 className="text-xl font-bold text-tatami-100 mb-6 font-display">
              Get in Touch
            </h3>
            <div className="space-y-6">
              {contactData.contactInfo.map((info) => (
                <a
                  key={info.id}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start group"
                >
                  <div className="w-10 h-10 bg-torii-600/20 rounded-lg flex items-center justify-center text-torii-500 mr-4 flex-shrink-0 mt-0.5 group-hover:bg-torii-600 group-hover:text-white transition-all duration-300">
                    <ContactIcon type={info.icon} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-tatami-200 mb-1 group-hover:text-lantern-400 transition-colors">
                      {info.label}
                    </h4>
                    <p className="text-tatami-400 text-sm leading-relaxed">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <p className="mt-8 text-tatami-500 text-sm border-t border-wood-700/50 pt-6">
              {contactData.reservationNote}
            </p>
          </div>
        </AnimatedSection>

        {/* Opening Hours */}
        <AnimatedSection animation="fade-up" delay={100}>
          <div className="bg-gradient-to-br from-torii-600 to-torii-700 rounded-xl p-8 h-full">
            <h3 className="text-xl font-bold text-white mb-6 font-display">
              Opening Hours
            </h3>
            <div className="space-y-4">
              {contactData.openingHours.map((schedule) => (
                <div
                  key={schedule.id}
                  className={`flex justify-between items-center py-3 border-b border-white/20 last:border-0 ${
                    schedule.hours === 'Closed' ? 'opacity-60' : ''
                  }`}
                >
                  <span className="text-white/90 font-medium">{schedule.days}</span>
                  <span className={`font-bold ${
                    schedule.hours === 'Closed' ? 'text-white/60' : 'text-white'
                  }`}>{schedule.hours}</span>
                </div>
              ))}
            </div>

            {contactData.lastOrderNote && (
              <p className="mt-4 text-white/80 text-sm text-center bg-white/10 rounded-lg py-2">
                {contactData.lastOrderNote}
              </p>
            )}

            {/* Map placeholder */}
            {/* Google Maps Embed */}
            <div className="mt-8 rounded-lg overflow-hidden h-40">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.5!2d109.2!3d-7.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6559e2e2e2e2e2%3A0x0!2sNAKAMA%20CAFE%20%26%20RESTO!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="NAKAMA Cafe & Resto Location"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}

export default Contact
