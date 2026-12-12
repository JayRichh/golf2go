
import { CtaBand } from "~/components/CtaBand";
import { PhotoHero } from "~/components/PhotoHero";
import { Container } from "~/components/ui/Container";
import { ImagePreview } from "~/components/ui/ImagePreview";
import { Text } from "~/components/ui/Text";
import { generateGallerySchema, generateImageSchema } from './schema';
import { SITE_URL } from '~/lib/site';
import { metadata } from './metadata';

const baseUrl = SITE_URL;

export { metadata };

interface GalleryImage {
  id: string;
  title: string;
  src: string;
  alt: string;
  category?: string;
  eventType?: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    title: "Twin Hedges, corporate event",
    src: "/1-Twin-Hedges-3-3m-x-75m.jpg",
    alt: "Twin Hedges course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "2",
    title: "Portable mini golf, business function",
    src: "/2-parties-and-events-golf2go-portable-miniature-golf.jpg",
    alt: "Portable mini golf, business function",
    category: "Corporate Events",
    eventType: "Business Function"
  },
  {
    id: "3",
    title: "Portable mini golf, events",
    src: "/3-fun-portable-mini-golf.jpg",
    alt: "Portable mini golf, events",
    category: "Entertainment",
    eventType: "Events"
  },
  {
    id: "4",
    title: "Portable mini golf, events",
    src: "/4-portable-miniature-golf.jpg",
    alt: "Portable mini golf, events",
    category: "Course Setup",
    eventType: "Events"
  },
  {
    id: "6",
    title: "Portable mini golf, corporate event",
    src: "/6-Forefront-400x400-Auckland-Forefront.jpg",
    alt: "Portable mini golf, corporate event",
    category: "Events",
    eventType: "Corporate"
  },
  {
    id: "8",
    title: "Portable mini golf, work function",
    src: "/8-work-function-fun-portable-mini-golf.jpg",
    alt: "Portable mini golf, work function",
    category: "Corporate Events",
    eventType: "Work Function"
  },
  {
    id: "9",
    title: "Portable mini putt, events",
    src: "/9-portable-mini-putt.jpg",
    alt: "Portable mini putt, events",
    category: "Course Setup",
    eventType: "Events"
  },
  {
    id: "10",
    title: "Triple Kidney, corporate event",
    src: "/10-Triple-Kidney-3-4m-x-9m.jpg",
    alt: "Triple Kidney course (3.4m x 9m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "11",
    title: "Slalom hump, installation",
    src: "/11-Slalom-hump-install.jpg",
    alt: "Slalom hump, installation",
    category: "Course Setup",
    eventType: "Installation"
  },
  {
    id: "12",
    title: "Slalom, corporate event",
    src: "/12-Slalom-2-8m-x-9m.jpg",
    alt: "Slalom course (2.8m x 9m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "13",
    title: "Single Kidney pipe, setup",
    src: "/13-Single-Kidney-pipe.jpg",
    alt: "Single Kidney pipe, setup",
    category: "Course Elements",
    eventType: "Setup"
  },
  {
    id: "14",
    title: "Single Kidney, corporate event",
    src: "/14-Single-Kidney-2-8m-x-9m.jpg",
    alt: "Single Kidney course (2.8m x 9m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "15",
    title: "Multi Tunnels, corporate event",
    src: "/15-Multi-tunnels-2-8m-x-9m.jpg",
    alt: "Multi Tunnels course (2.8m x 9m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "16",
    title: "Holy Bridge, corporate event",
    src: "/16-Holy-Bridge-3-3m-x-75m.jpg",
    alt: "Holy Bridge course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "17",
    title: "Portable mini golf close-up, setup",
    src: "/17-golf2go-portable-miniature-golf-close-up.jpg",
    alt: "Portable mini golf close-up, setup",
    category: "Course Details",
    eventType: "Setup"
  },
  {
    id: "18",
    title: "His and Hers, corporate event",
    src: "/18-His-and-Hers-2-4m-x-1-5m.jpg",
    alt: "His and Hers course (2.4m x 1.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "19",
    title: "Bridge over the River, corporate event",
    src: "/19-Bridge-over-the-River-3-3m-x-9m.jpg",
    alt: "Bridge over the River course (3.3m x 9m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "20",
    title: "3n1, corporate event",
    src: "/20-3n1-3-3m-x-75m.jpg",
    alt: "3n1 course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "21",
    title: "Tri Harder, corporate event",
    src: "/21-Tri-Harder-3-3m-x-75m.jpg",
    alt: "Tri Harder course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "22",
    title: "The Road Narrows, corporate event",
    src: "/22-The-Road-Narrows-2-8m-x-9m.jpg",
    alt: "The Road Narrows course (2.8m x 9m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "23",
    title: "Short Bridge, corporate event",
    src: "/23-Short-Bridge-2-8m-x-9m.jpg",
    alt: "Short Bridge course (2.8m x 9m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "24",
    title: "Right Hand Bend, corporate event",
    src: "/24-Right-Hand-Bend-2-4m-x-1-5m.jpg",
    alt: "Right Hand Bend course (2.4m x 1.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "25",
    title: "Rain Drops, corporate event",
    src: "/25-Rain-Drops-3-3m-x-75m.jpg",
    alt: "Rain Drops course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "26",
    title: "Mole Hill, corporate event",
    src: "/26-Mole-Hill-3-3m-x-75m.jpg",
    alt: "Mole Hill course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "27",
    title: "Dart Board, corporate event",
    src: "/27-Dart-Board-3-3m-x-75m.jpg",
    alt: "Dart Board course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "28",
    title: "Chop Sticks, corporate event",
    src: "/28-Chop-Sticks-3-3m-x-75m.jpg",
    alt: "Chop Sticks course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "29",
    title: "Alcapoco, corporate event",
    src: "/29-Alcapoco-3-3m-x-75.jpg",
    alt: "Alcapoco course (3.3m x 7.5m), corporate event",
    category: "Premium Courses",
    eventType: "Corporate"
  },
  {
    id: "30",
    title: "Portable mini golf, corporate event",
    src: "/30-Tiger-400x400-Golf-Tournaments.jpg",
    alt: "Portable mini golf, corporate event",
    category: "Tournaments",
    eventType: "Corporate"
  },
];

export default function GalleryPage() {
  // Generate schema markup for server-side rendering
  const gallerySchema = generateGallerySchema(baseUrl, galleryImages);
  const imageSchemas = galleryImages.map(img => generateImageSchema(baseUrl, img));

  return (
    <>
      {/* Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([gallerySchema, ...imageSchemas])
        }}
      />
      
        <div>
        <PhotoHero image="/3-fun-portable-mini-golf.jpg">
          <Text variant="h1" className="font-bold tracking-tight" itemProp="name">
            Mini Golf &amp; Mini Putt Hire Gallery
          </Text>
          <Text variant="xl" className="mx-auto mt-6 max-w-2xl" itemProp="description">
            See our portable mini golf courses in action at parties, events and functions across New Zealand
          </Text>
        </PhotoHero>

        {/* Gallery Grid */}
        <section className="section-y" itemScope itemType="https://schema.org/ImageGallery">
        <Container size="xl">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="w-full"
                itemScope
                itemType="https://schema.org/ImageObject"
              >
                <meta itemProp="name" content={image.title} />
                <meta itemProp="description" content={image.alt} />
                <meta itemProp="contentUrl" content={`${baseUrl}${image.src}`} />
                <ImagePreview
                  src={image.src}
                  alt={image.alt}
                  title={image.title}
                  loading={index < 2 ? "eager" : "lazy"}
                />
                <div className="mt-2 text-center">
                  <Text variant="sm" className="text-foreground-secondary">
                    {image.category && <span className="font-medium">{image.category}</span>}
                    {image.eventType && (
                      <>
                        <span className="mx-2">•</span>
                        <span>{image.eventType}</span>
                      </>
                    )}
                  </Text>
                </div>
              </div>
            ))}
          </div>
          </Container>

          {/* SEO Text Section */}
          <Container size="xl" className="mt-16">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Text variant="lg" className="text-foreground-secondary">
              Browse our portable mini golf and mini putt courses set up at events across New Zealand — parties, birthdays, fundraisers, weddings and corporate functions.
            </Text>
            <Text variant="base" className="text-foreground-secondary">
              From the Hole in One Challenge to full 9 hole courses, every setup is delivered, installed and packed down by our team.
            </Text>
            <Text variant="base" className="text-foreground-secondary">
              Like what you see? Get in touch for a free quote on mini golf hire for your next event.
            </Text>
          </div>
          </Container>
        </section>

        <CtaBand title="Ready to Book Your Mini Golf Hire?">
          Tell us about your event and we&apos;ll send you a free, no-obligation quote.
        </CtaBand>
      </div>
    </>
  );
}
