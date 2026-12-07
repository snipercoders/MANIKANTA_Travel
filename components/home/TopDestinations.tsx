'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const destinations = [
  {
    title: 'Coorg - Scotland of India',
    days: '3 Days Trip',
    price: '₹12,999',
    rating: 4.8,
    reviews: '3.4k reviews',
    description: 'Coffee plantations, waterfalls, and misty mountains in Karnataka',
    location: 'Karnataka',
    features: ['Coffee Estate Visit', 'Waterfalls', 'Trekking'],
    imgUrl: 'https://res.cloudinary.com/dzoxwk1jc/image/upload/v1765891189/licensed-image_imwjve.jpg',
  },
  {
    title: 'Munnar - Tea Gardens',
    days: '4 Days Trip',
    price: '₹14,999',
    rating: 4.9,
    reviews: '2.8k reviews',
    description: 'Rolling tea plantations and cool climate in Kerala',
    location: 'Kerala',
    features: ['Tea Estate Tour', 'Eravikulam National Park', 'Mattupetty Dam'],
    imgUrl: 'https://res.cloudinary.com/dzoxwk1jc/image/upload/v1765891271/licensed-image_hmjx09.jpg',
  },
  {
    title: 'Chikmagalur - Hill Station',
    days: '3 Days Trip',
    price: '₹11,999',
    rating: 4.7,
    reviews: '1.9k reviews',
    description: 'Coffee plantations and scenic beauty in Karnataka',
    location: 'Karnataka',
    features: ['Mullayanagiri Trek', 'Coffee Museum', 'Waterfalls'],
    imgUrl: 'https://res.cloudinary.com/dzoxwk1jc/image/upload/v1765891406/hebbe-falls_ejnwzi.jpg',
  },
  {
    title: 'Sabarimala',
    days: '2 Days / 1 Night',
    price: 'Contact for price',
    rating: 4.9,
    reviews: 'Pilgrim favorite',
    description: 'A peaceful pilgrimage to Lord Ayyappa’s sacred hill shrine in Kerala',
    location: 'Kerala',
    features: ['Sabarimala Temple', 'Pamba River', 'Pilgrimage Tour'],
    imgUrl: '/images/hero/Sabarimala.jpg',
  },
];

export default function TopDestinations() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [imageErrors, setImageErrors] = useState<boolean[]>(new Array(destinations.length).fill(false));

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = window.setInterval(() => {
      if (slider.matches(':hover') || slider.contains(document.activeElement)) return;
      const card = slider.querySelector<HTMLElement>('[data-destination-card]');
      const step = (card?.offsetWidth ?? slider.clientWidth) + 24;
      const atStart = slider.scrollLeft <= 8;
      if (atStart) {
        slider.scrollLeft = slider.scrollWidth - slider.clientWidth;
      } else {
        slider.scrollTo({ left: Math.max(0, slider.scrollLeft - step), behavior: 'smooth' });
      }
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  const moveSlider = (direction: -1 | 1) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const card = slider.querySelector<HTMLElement>('[data-destination-card]');
    slider.scrollBy({ left: direction * ((card?.offsetWidth ?? slider.clientWidth) + 24), behavior: 'smooth' });
  };

  const handleImageError = (index: number) => {
    setImageErrors((previous) => previous.map((failed, itemIndex) => itemIndex === index ? true : failed));
  };

  return (
    <section className="overflow-hidden bg-gray-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-14"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white sm:text-sm">
            <MapPin className="h-4 w-4" />
            POPULAR DESTINATIONS
          </div>
          <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl lg:text-5xl xl:text-6xl">
            Top <span>Destinations</span> in South India
          </h2>
          <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg lg:text-xl">
            Discover the most beautiful destinations in <strong className="text-black">Karnataka, Kerala, Tamil Nadu</strong> and across South India with our curated travel packages.
          </p>
        </motion.div>

        <div className="mb-4 flex justify-end gap-2 sm:mb-5">
          <button
            type="button"
            onClick={() => moveSlider(-1)}
            aria-label="Show previous destinations"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-black shadow-sm transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => moveSlider(1)}
            aria-label="Show next destinations"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-black shadow-sm transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6 [scrollbar-width:thin] sm:gap-6"
          aria-label="Popular South India destinations"
        >
          {destinations.map((dest, index) => (
            <motion.article
              key={dest.title}
              data-destination-card
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group w-[86vw] max-w-[370px] flex-none snap-start overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-shadow hover:shadow-2xl sm:w-[min(46vw,370px)] lg:w-[calc((100%-3rem)/3)]"
            >
              <div className="relative h-52 overflow-hidden sm:h-60">
                <Image
                  src={imageErrors[index] ? '/images/gallery/travel_image.jpeg' : dest.imgUrl}
                  alt={dest.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                  onError={() => handleImageError(index)}
                />
                <div className="absolute left-4 top-4 flex items-center gap-1 rounded-lg border border-white/20 bg-black/80 px-3 py-1.5 text-white backdrop-blur-sm">
                  <Star className="h-4 w-4 fill-current text-gray-300" />
                  <span className="font-bold">{dest.rating}</span>
                </div>
                <div className="absolute right-4 top-4 rounded-lg bg-black px-3 py-2 text-sm font-bold text-white sm:px-4">
                  {dest.price}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="mb-2 text-lg font-bold text-black sm:text-xl">{dest.title}</h3>
                <p className="mb-4 min-h-10 text-sm text-gray-600">{dest.description}</p>
                <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-700">
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-black" />{dest.days}</span>
                  <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-black" />{dest.location}</span>
                </div>
                <div className="mb-5 flex min-h-14 flex-wrap content-start gap-2">
                  {dest.features.map((feature) => (
                    <span key={feature} className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-black">
                      {feature}
                    </span>
                  ))}
                </div>
                <button type="button" className="w-full rounded-lg bg-black py-3 font-bold text-white transition-colors hover:bg-gray-800">
                  Explore {dest.title}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
