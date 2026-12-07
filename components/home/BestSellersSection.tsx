'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Users, Car, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const packages = [
  {
    title: 'Bangalore to Coorg Tour',
    price: '₹12,999',
    duration: '3 Days',
    passengers: '6-8 Persons',
    vehicle: 'Innova Crysta',
    locations: ['Bangalore', 'Madikeri', 'Abbey Falls', 'Talakaveri'],
    imgUrl: 'https://res.cloudinary.com/dzoxwk1jc/image/upload/v1765891189/licensed-image_imwjve.jpg',
    description: 'Explore Scotland of India with comfortable stay and sightseeing in Coorg',
    rating: 4.8,
    features: ['Breakfast Included', 'Hotel Stay', 'Driver Allowance'],
  },
  {
    title: 'South India Temple Tour',
    price: '₹24,999',
    duration: '7 Days',
    passengers: '12 Persons',
    vehicle: 'Tempo Traveller',
    locations: ['Chennai', 'Tirupati', 'Pondicherry', 'Mahabalipuram'],
    imgUrl: 'https://res.cloudinary.com/dzoxwk1jc/image/upload/v1765891271/licensed-image_hmjx09.jpg',
    description: 'Spiritual journey covering major temples of South India including Tirupati and Chennai',
    rating: 4.9,
    features: ['Temple Guide', 'AC Vehicle', 'Veg Meals'],
  },
  {
    title: 'Mysuru-Ooty Luxury Trip',
    price: '₹18,499',
    duration: '4 Days',
    passengers: '4-6 Persons',
    vehicle: 'Toyota Fortuner',
    locations: ['Mysore Palace', 'Ooty Lake', 'Botanical Garden', 'Tea Estates'],
    imgUrl: 'https://res.cloudinary.com/dzoxwk1jc/image/upload/v1765891406/hebbe-falls_ejnwzi.jpg',
    description: 'Royal palaces to hill stations - premium comfort package from Mysore to Ooty',
    rating: 4.7,
    features: ['Luxury Stay', 'Sightseeing', 'All Meals'],
  },
  {
    title: 'Sabarimala Pilgrimage Tour',
    price: 'Contact for price',
    duration: '2 Days / 1 Night',
    passengers: 'Pilgrimage Group',
    vehicle: 'Tempo Traveller',
    locations: ['Pamba', 'Sabarimala Temple'],
    imgUrl: '/images/hero/Sabarimala.jpg',
    description: 'A peaceful pilgrimage to Lord Ayyappa’s sacred hill shrine in Kerala',
    rating: 4.9,
    features: ['Temple Visit', 'Pamba River', 'Pilgrimage Tour'],
  },
];

export default function BestSellersSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [imageErrors, setImageErrors] = useState<boolean[]>(new Array(packages.length).fill(false));

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = window.setInterval(() => {
      if (slider.matches(':hover') || slider.contains(document.activeElement)) return;
      const card = slider.querySelector<HTMLElement>('[data-package-card]');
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
    const card = slider.querySelector<HTMLElement>('[data-package-card]');
    slider.scrollBy({ left: direction * ((card?.offsetWidth ?? slider.clientWidth) + 24), behavior: 'smooth' });
  };

  const handleImageError = (index: number) => {
    setImageErrors((previous) => previous.map((failed, itemIndex) => itemIndex === index ? true : failed));
  };

  return (
    <section className="overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-14"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white sm:text-sm">
            <Award className="h-4 w-4" />
            BEST SELLERS
          </div>
          <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl lg:text-5xl xl:text-6xl">
            Most Popular <span>Tour Packages</span>
          </h2>
          <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg lg:text-xl">
            Book our most-loved tour packages for an unforgettable journey across <strong className="text-black">South India</strong>.
          </p>
        </motion.div>

        <div className="mb-4 flex justify-end gap-2 sm:mb-5">
          <button type="button" onClick={() => moveSlider(-1)} aria-label="Show previous tour packages" className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-black shadow-sm transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => moveSlider(1)} aria-label="Show next tour packages" className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-black shadow-sm transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div ref={sliderRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6 [scrollbar-width:thin] sm:gap-6" aria-label="Popular tour packages">
          {packages.map((pkg, index) => (
            <motion.article
              key={pkg.title}
              data-package-card
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group w-[86vw] max-w-[370px] flex-none snap-start overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-shadow hover:shadow-2xl sm:w-[min(46vw,370px)] lg:w-[calc((100%-3rem)/3)]"
            >
              <div className="relative h-52 overflow-hidden sm:h-60">
                <Image
                  src={imageErrors[index] ? '/images/gallery/travel_image.jpeg' : pkg.imgUrl}
                  alt={pkg.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                  onError={() => handleImageError(index)}
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                  <Star className="h-3 w-3 fill-current text-yellow-300" />
                  BESTSELLER
                </div>
                <div className="absolute right-4 top-4 rounded-lg bg-black px-3 py-2 text-sm font-bold text-white sm:px-4">
                  {pkg.price}
                </div>
              </div>

              <div className="flex h-[340px] flex-col p-5 sm:p-6">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-black sm:text-xl">{pkg.title}</h3>
                  <span className="flex shrink-0 items-center gap-1 rounded-lg bg-gray-100 px-2 py-1 text-sm font-bold text-black">
                    <Star className="h-4 w-4 fill-current text-yellow-500" />{pkg.rating}
                  </span>
                </div>
                <p className="mb-4 min-h-10 text-sm text-gray-600">{pkg.description}</p>
                <div className="mb-4 grid grid-cols-2 gap-3 text-sm text-gray-700">
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-black" />{pkg.duration}</span>
                  <span className="flex items-center gap-2"><Users className="h-4 w-4 shrink-0 text-black" />{pkg.passengers}</span>
                  <span className="flex items-center gap-2"><Car className="h-4 w-4 shrink-0 text-black" />{pkg.vehicle}</span>
                  <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-black" />{pkg.locations.length} Stops</span>
                </div>
                <div className="mb-4 flex min-h-14 flex-wrap content-start gap-2">
                  {pkg.features.map((feature) => (
                    <span key={feature} className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-black">{feature}</span>
                  ))}
                </div>
                <button type="button" className="mt-auto w-full rounded-lg bg-black py-3 font-bold text-white transition-colors hover:bg-gray-800">
                  Book This Package
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
