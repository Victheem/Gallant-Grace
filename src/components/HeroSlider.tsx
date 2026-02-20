import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contactInfo, heroSlides } from '@/data/properties';
import { cn } from '@/lib/utils';

const SLIDE_DURATION = 6000; // 6 seconds per slide

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = heroSlides[currentSlide];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
    }),
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'tween', duration: 0.8, ease: 'easeInOut' },
            opacity: { duration: 0.5 },
          }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 gradient-hero" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="container relative z-10 py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="max-w-2xl"
          >
            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-background mb-4 leading-tight"
            >
              {slide.title.includes('Dream') ? (
                <>
                  Find Your <span className="text-primary">Dream</span> Home
                </>
              ) : (
                slide.title
              )}
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="font-display text-2xl md:text-3xl lg:text-4xl font-semibold text-background/90 mb-4"
            >
              with Gallant Grace Properties
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-background/80 text-lg md:text-xl mb-8"
            >
              {slide.subtitle || '...Hub of Trust and Comfort'}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="gradient-orange text-primary-foreground hover:opacity-90 transition-all duration-300 px-8 py-6 text-base font-semibold hover:scale-105"
                asChild
              >
                <Link to="/properties">VIEW PROPERTIES</Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-background/30 text-background bg-background/10 hover:bg-background/20 px-8 py-6 text-base font-semibold gap-2 backdrop-blur-sm transition-all duration-300 hover:scale-105"
                asChild
              >
                <a href={`tel:${contactInfo.phone}`}>
                  <Phone className="w-5 h-5" />
                  {contactInfo.phone}
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-background/20 backdrop-blur-sm text-background hover:bg-background/30 transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-background/20 backdrop-blur-sm text-background hover:bg-background/30 transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              'h-2 rounded-full transition-all duration-500',
              index === currentSlide
                ? 'w-8 bg-primary'
                : 'w-2 bg-background/50 hover:bg-background/70'
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <motion.div
        key={`progress-${currentSlide}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-primary origin-left z-20"
      />
    </section>
  );
};

export default HeroSlider;
