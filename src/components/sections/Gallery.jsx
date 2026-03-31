import { useState } from 'react'
import { galleryData } from '../../data/gallery'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredImages = activeFilter === 'All'
    ? galleryData.images
    : galleryData.images.filter(img => img.category === activeFilter)

  return (
    <Section id="gallery" bgColor="bg-tatami-100">
      <SectionTitle
        title={galleryData.sectionTitle}
        subtitle={galleryData.sectionSubtitle}
      />

      {/* Filter buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {galleryData.categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeFilter === category
                ? 'bg-wood-900 text-tatami-100'
                : 'bg-white text-wood-700 hover:bg-tatami-200 border border-tatami-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredImages.map((image, index) => (
          <AnimatedSection
            key={image.id}
            animation="fade-up"
            delay={index * 50}
          >
            <div className="group relative aspect-square bg-wood-200 rounded-xl overflow-hidden cursor-pointer">
              {/* Placeholder for image */}
              <div className="absolute inset-0 bg-gradient-to-br from-wood-300 to-wood-400 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-wood-500/30 flex items-center justify-center">
                    <svg className="w-6 h-6 text-wood-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-wood-600 text-sm font-medium">{image.title}</p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-wood-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-tatami-100 font-bold mb-1">{image.title}</h4>
                  <p className="text-tatami-400 text-sm">{image.description}</p>
                  <span className="inline-block mt-2 text-xs text-torii-400 bg-torii-900/50 px-2 py-1 rounded-full">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Note for adding real photos */}
      <p className="text-center text-wood-500 text-sm mt-8">
        Add your photos to bring this gallery to life!
      </p>
    </Section>
  )
}

export default Gallery
