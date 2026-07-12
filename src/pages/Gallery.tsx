import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import GalleryGrid from '../components/GalleryGrid'
import CTASection from '../components/CTASection'
import { featuredImages, galleryGroups } from '../data/organization'

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Building a legacy of impact"
        subtitle="A window into our outreaches, empowerment programmes and the communities we serve. Select any photo to view it larger."
        bgImage={featuredImages.gallery}
      />

      {galleryGroups.map((group, i) => (
        <section key={group.title} className={i % 2 === 1 ? 'bg-cream' : ''}>
          <div className="container-x py-14 sm:py-16">
            <SectionHeading
              eyebrow={`Gallery ${String(i + 1).padStart(2, '0')}`}
              title={group.title}
              subtitle={group.caption}
            />
            <div className="mt-10">
              <GalleryGrid images={group.images} altPrefix={group.title} />
            </div>
          </div>
        </section>
      ))}

      <CTASection />
    </>
  )
}
