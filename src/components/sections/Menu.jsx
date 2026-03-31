import { useState } from 'react'
import { menuData } from '../../data/menu'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(menuData.categories[0].id)

  const currentCategory = menuData.categories.find(cat => cat.id === activeCategory)

  return (
    <Section id="menu" bgColor="bg-wood-900">
      <SectionTitle
        title={menuData.sectionTitle}
        subtitle={menuData.sectionSubtitle}
        dark
      />

      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {menuData.categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
              activeCategory === category.id
                ? 'bg-lantern-500 text-wood-900 shadow-lg shadow-lantern-500/30'
                : 'bg-wood-800 text-tatami-300 hover:bg-wood-700 border border-lantern-500/30 hover:border-lantern-500'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Category description */}
      <AnimatedSection animation="fade-up" key={activeCategory}>
        <p className="text-center text-tatami-400 mb-8 text-lg">
          {currentCategory?.description}
        </p>
      </AnimatedSection>

      {/* Menu items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {currentCategory?.items.map((item, index) => (
          <AnimatedSection
            key={item.id}
            animation="fade-up"
            delay={index * 50}
          >
            <div className={`relative bg-wood-800 rounded-[2rem] p-1 group hover:scale-[1.02] transition-all duration-300 h-full ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}>
              {/* Inner card with border effect */}
              <div className={`bg-wood-800 rounded-[1.75rem] border-2 border-lantern-500 p-4 h-full flex items-center gap-4 ${
                index % 2 === 1 ? 'flex-row-reverse' : ''
              }`}>
                {/* Circular food image */}
                {item.image && (
                  <div className="w-24 h-24 md:w-28 md:h-28 flex-shrink-0 rounded-full overflow-hidden border-[3px] border-lantern-500 shadow-lg shadow-lantern-500/20">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                {/* Content */}
                <div className={`flex-1 min-w-0 ${index % 2 === 1 ? 'text-right' : ''}`}>
                  <div className={`flex items-start gap-2 mb-2 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                    <h3 className="text-lg font-bold text-lantern-400 font-display">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span className="bg-torii-600 text-white text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-tatami-300 text-sm leading-relaxed mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <span className="text-lantern-500 font-bold text-xl">
                    Rp {item.price}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Note */}
      <p className="text-center text-tatami-500 text-sm mt-10">
        * Prices may vary. Ask our staff for today's specials!
      </p>
    </Section>
  )
}

export default Menu
