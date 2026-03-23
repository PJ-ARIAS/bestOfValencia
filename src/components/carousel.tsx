import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import "./carousel.css";

// llamar a las imagenes por medio de un array de objetos donde se encuentran las imagenes
const imageFiles = import.meta.glob("../images/*", {
  eager: true,
  import: "default",
});
const imageList = Object.values(imageFiles) as string[];

interface Slide {
  id: number;
  title: string;
  description: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: "🏛️ Private Old Town Tour",
    description:
      "Discover the historic heart of Valencia with a private guide through the charming streets of El Carmen. Visit iconic landmarks such as Plaza de la Virgen, Valencia Cathedral, and the UNESCO-listed Silk Exchange (La Lonja de la Seda). This experience reveals hidden corners, local stories, and the cultural essence of the city in a personalized way.",
    image: imageList[3],
  },
  {
    id: 2,
    title: "🏙️ City of Arts & Sciences Experience",
    description:
      "Explore Valencia’s most futuristic architectural complex designed by Santiago Calatrava. Walk through the impressive surroundings of the Hemisfèric, Museu de les Ciències, and Oceanogràfic. This experience combines modern architecture, science, and leisure in one of the most iconic areas of the city.",
    image: imageList[5],
  },
  {
    id: 3,
    title: "🚲 Valencia Bike Tour",
    description:
      "Enjoy a guided bike tour through the Turia Gardens, a unique green park built on a former riverbed. Ride past the City of Arts & Sciences, historic bridges, and vibrant neighborhoods while learning about Valencia’s transformation into a modern Mediterranean city.",
    image: imageList[2],
  },
  {
    id: 4,
    title: "🛺 Valencia Tuk Tuk Tour",
    description:
      "A comfortable panoramic tour covering Valencia’s highlights, including the historic center, the Marina, and the City of Arts & Sciences. Perfect for a quick and effortless introduction to the city.",
    image: imageList[16],
  },
  {
    id: 5,
    title: "🌅 Albufera Nature Experience",
    description:
      "Escape to Albufera Natural Park, just 20 minutes from Valencia. Discover rice fields, traditional villages, and enjoy a peaceful boat ride on the lagoon. This is the birthplace of paella and one of the most authentic landscapes in the region.",
    image: imageList[1],
  },
  {
    id: 6,
    title: "🥘 Paella Experience",
    description:
      "Learn how to cook authentic Valencian paella with local chefs. Visit a traditional setting where you will discover the ingredients, cooking techniques, and cultural importance of this iconic dish, followed by a shared meal.",
    image: imageList[10],
  },
  {
    id: 7,
    title: "⛵ Catamaran Sunset Experience",
    description:
      "Sail along the Mediterranean coast from Valencia Marina while enjoying stunning sunset views. A relaxing and scenic experience ideal for unwinding after a day of exploring.",
    image: imageList[4],
  },
  {
    id: 8,
    title: "🧘 Wellness Experience (Las Arenas Spa)",
    description:
      "Relax at a luxury spa located by Malvarrosa Beach. Enjoy thermal circuits, pools, and wellness treatments in an exclusive seaside setting.",
    image: imageList[13],
  },
  {
    id: 9,
    title: "💃 Flamenco Experience",
    description:
      "Experience the passion of Spanish flamenco with a live performance featuring music, singing, and dance. A cultural immersion into one of Spain’s most iconic traditions.",
    image: imageList[7],
  },
  {
    id: 10,
    title: "🍸 Agua de Valencia Experience",
    description:
      "Taste Valencia’s signature cocktail made with fresh orange juice, cava, and spirits in a local bar atmosphere. A fun and social experience.",
    image: imageList[0],
  },
  {
    id: 11,
    title: "🍽️ Tapas Route Experience",
    description:
      "Explore Valencia’s culinary scene through a guided tapas tour in neighborhoods like El Carmen or Ruzafa. Enjoy traditional dishes paired with local drinks while discovering the city’s food culture.",
    image: imageList[14],
  },
  {
    id: 12,
    title: "🌙 Valencia Nightlife Experience",
    description:
      "Discover the best nightlife spots in Valencia, from trendy bars to lively clubs. A curated itinerary designed to experience the city like a local.",
    image: imageList[6],
  },
  {
    id: 13,
    title: "🏛️ Museums Experience",
    description:
      "Visit Valencia’s top cultural institutions such as IVAM or the Fine Arts Museum (San Pío V). A journey through classical and contemporary art.",
    image: imageList[8],
  },
  {
    id: 14,
    title: "🎼 Opera Experience",
    description:
      "Enjoy a performance at Palau de les Arts or Palau de la Música. A refined cultural experience for music lovers.",
    image: imageList[9],
  },
  {
    id: 15,
    title: "🍷 Wine Tasting Experience",
    description:
      "Taste a selection of Valencian wines guided by experts. Learn about local grape varieties and wine traditions in a relaxed environment.",
    image: imageList[17],
  },
  {
    id: 16,
    title: "🍊 Orange Farm Experience",
    description:
      "Visit a traditional Valencian orchard and learn about citrus cultivation. Walk through orange groves and enjoy fresh tastings directly from the source.",
    image: imageList[15],
  },
  {
    id: 17,
    title: "🍸 Cocktail Rooftop Experience",
    description:
      "Enjoy cocktails with panoramic views over Valencia in a stylish rooftop setting. Perfect for sunset or evening relaxation.",
    image: imageList[11],
  },
  {
    id: 18,
    title: "🎨 Art & Wine Experience",
    description:
      "Combine creativity and leisure in this painting workshop paired with wine tasting. A relaxed and social activity suitable for all levels.",
    image: imageList[18],
  },
  {
    id: 19,
    title: "🚙 Jeep Safari Adventure",
    description:
      "Explore the Valencian countryside and mountains in a 4x4 vehicle. Discover hidden landscapes, viewpoints, and rural areas off the beaten path.",
    image: imageList[12],
  },
];

export default function Carousel() {
  const autoplayPlugin = useRef(
    Autoplay({
      delay: 3000,
      stopOnMouseEnter: true,
      stopOnInteraction: false,
    }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [autoplayPlugin.current],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <div className="carousel-wrapper">
      <div ref={emblaRef} className="carousel-viewport">
        <div className="carousel-container">
          {slides.map((slide) => (
            <div key={slide.id} className="carousel-slide">
              <img
                src={slide.image}
                alt={slide.title}
                className="carousel-image"
              />
              <div className="carousel-overlay">
                <h3 className="carousel-overlay-title">{slide.title}</h3>
                <p className="carousel-overlay-desc">{slide.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="carousel-btn carousel-btn-prev"
        aria-label="Anterior"
      >
        ‹
      </button>
      <button
        onClick={scrollNext}
        className="carousel-btn carousel-btn-next"
        aria-label="Siguiente"
      >
        ›
      </button>

      <div className="carousel-dots">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`carousel-dot${index === selectedIndex ? " carousel-dot-active" : ""}`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
