import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { Breadcrumb } from '../components/Breadcrumb';
import { GalleryCard } from '../components/GalleryCard';
import { Lightbox } from '../components/Lightbox';
import { galleryData, galleryCategories } from '../data/gallery';

export const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === selectedCategory);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <SEOHead
        title="Clinic Photo Gallery | Gautam ENT Clinic Kota"
        description="Explore Gautam ENT Clinic in Shrinathpuram-A, Kota. View our ENT surgical microscope, examination suite, and clinic facilities."
        keywords="Gautam ENT Clinic photos, ENT clinic in Shrinathpuram Kota, ENT equipment Kota"
        canonical="https://gautamentclinic.com/gallery"
        breadcrumbs={[
          { name: 'Home', url: 'https://gautamentclinic.com/' },
          { name: 'Gallery', url: 'https://gautamentclinic.com/gallery' },
        ]}
      />

      <div className="bg-[#F2F6FA] min-h-screen text-[#172435]">
        {/* Clean Medical Breadcrumb Banner */}
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb current="Gallery" />
            <h1 className="text-section-title text-[#172435]">
              Clinic Gallery
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#526174] max-w-2xl leading-relaxed">
              Explore the clinic facilities, diagnostic equipment, certificates, and consultation spaces of Gautam ENT Clinic, Kota.
            </p>
          </div>
        </section>

        {/* Category Filters */}
        <section className="bg-white border-b border-[#DCE5EE] py-4">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2.5 overflow-x-auto scrollbar-none">
            <span className="text-[13px] font-semibold text-[#526174] flex items-center gap-1.5 mr-2 flex-shrink-0">
              <Filter className="w-4 h-4 text-[#1172BD]" /> Filter:
            </span>
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`text-[13px] font-semibold px-4 py-2 rounded-[8px] transition-colors whitespace-nowrap flex-shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#1172BD] text-white'
                    : 'bg-[#F2F6FA] text-[#172435] border border-[#DCE5EE] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Photos Grid */}
        <section className="section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, idx) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightboxIndex(idx)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Full-Screen Lightbox Modal */}
        {activeItem && (
          <Lightbox
            image={activeItem.src}
            title={activeItem.title}
            caption={activeItem.caption}
            category={activeItem.category}
            currentIndex={lightboxIndex}
            totalCount={filteredItems.length}
            onClose={() => setLightboxIndex(null)}
            onPrev={
              lightboxIndex > 0 ? () => setLightboxIndex(lightboxIndex - 1) : null
            }
            onNext={
              lightboxIndex < filteredItems.length - 1
                ? () => setLightboxIndex(lightboxIndex + 1)
                : null
            }
          />
        )}
      </div>
    </>
  );
};

export default Gallery;
