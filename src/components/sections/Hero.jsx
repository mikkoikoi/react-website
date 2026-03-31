import { heroData } from '../../data/hero'
import Button from '../ui/Button'
import AnimatedSection from '../ui/AnimatedSection'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image - Japanese bamboo/leaves pattern */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1920&q=80')`,
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-wood-950/70" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f9a007' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-24">
            {/* Left side - Text content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <AnimatedSection animation="fade-up">
                <p className="text-lantern-400 text-lg md:text-xl tracking-[0.3em] uppercase mb-4">
                  {heroData.subtitle}
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={100}>
                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-tatami-100 mb-6 tracking-wider font-display">
                  {heroData.title}
                </h1>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={200}>
                <p className="text-2xl sm:text-3xl md:text-4xl text-tatami-200 mb-8 font-display italic">
                  {heroData.tagline}
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={300}>
                <p className="text-tatami-400 text-base md:text-lg max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed">
                  {heroData.description}
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={400}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  {heroData.ctaButtons.map((button) => (
                    <Button
                      key={button.id}
                      href={button.href}
                      primary={button.primary}
                      className="px-8 py-3"
                    >
                      {button.label}
                    </Button>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Right side - Featured food image */}
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <AnimatedSection animation="fade-up" delay={200}>
                <div className="relative">
                  {/* Decorative circle behind */}
                  <div className="absolute inset-0 bg-gradient-to-br from-lantern-500/20 to-torii-600/20 rounded-full blur-3xl scale-110" />

                  {/* Main food image */}
                  <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem]">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-wood-800 to-wood-900 shadow-2xl" />
                    <img
                      src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=600&fit=crop"
                      alt="Signature Ramen"
                      className="relative w-full h-full object-cover rounded-full border-4 border-tatami-800/50 shadow-2xl"
                    />

                    {/* Floating label */}
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-wood-900/90 backdrop-blur-sm px-6 py-2 rounded-full border border-lantern-500/30">
                      <span className="text-lantern-400 font-display text-sm tracking-wider">Signature Dish</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-tatami-500 text-xs tracking-widest uppercase">Scroll</span>
          <svg
            className="w-5 h-5 text-tatami-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-24 left-8 w-20 h-20 border-l-2 border-t-2 border-lantern-500/20 hidden lg:block" />
      <div className="absolute bottom-24 right-8 w-20 h-20 border-r-2 border-b-2 border-lantern-500/20 hidden lg:block" />
    </section>
  )
}

export default Hero
