import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguages } from '../../hooks/useProgramming';
import Skeleton from '../../components/common/Skeleton';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import './ProgrammingSlider.scss';

const ProgrammingSlider = () => {
  const { data, isLoading, isError } = useLanguages({ limit: 20 });
  const languages = data?.languages || [];
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef(null);
  const [itemsPerView, setItemsPerView] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(4);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isLoading) {
    return (
      <div className="w-full bg-gradient-to-br from-gray-50 to-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Skeleton variant="title" width="250px" className="mb-2" />
          <Skeleton width="300px" className="mb-8" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <Skeleton height="160px" className="w-full" />
                <div className="p-3 sm:p-4">
                  <Skeleton width="60%" className="h-5" />
                  <Skeleton width="40%" className="h-3 mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError || languages.length === 0) {
    return (
      <div className="w-full bg-gradient-to-br from-gray-50 to-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-6xl mb-4">🔌</div>
          <h3 className="text-xl font-semibold text-gray-700">
            No Programming Languages Available
          </h3>
          <p className="text-gray-500 mt-2">Check back later for new content!</p>
        </div>
      </div>
    );
  }

  const LanguageCard = ({ language }) => (
    <Link
      to={`/programming/${language.slug}`}
      className="group block transition-all duration-300 overflow-hidden h-full flex flex-col"
    >
      <div className="relative h-40 sm:h-44 md:h-48 bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden flex-shrink-0">
        {language.icon ? (
          <img
            src={language.icon}
            alt={language.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl lg:text-6xl bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold">
            {language.name.charAt(0)}
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-blue-600 font-semibold text-xs sm:text-sm">
            Explore
          </span>
        </div>
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium text-gray-700 shadow-md">
          {language.topics?.length || 0} Topics
        </div>
      </div>
      <div className="p-3 sm:p-4 lg:p-5 flex-1 flex flex-col">
        <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
          {language.name}
        </h3>
      </div>
    </Link>
  );

  const slides = [];
  for (let i = 0; i < languages.length; i += itemsPerView) {
    slides.push(languages.slice(i, i + itemsPerView));
  }

  const getGridClass = () => {
    if (itemsPerView === 2) {
      return 'grid-cols-2';
    }
    return 'grid-cols-2 lg:grid-cols-4';
  };

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  const handleDotClick = (index) => {
    setCurrentSlide(index);
    const carouselElement = document.querySelector('.programming-slider .carousel');
    if (carouselElement) {
      const dots = document.querySelectorAll('.programming-slider .carousel .control-dots .dot');
      if (dots[index]) {
        dots[index].click();
      }
    }
  };

  return (
    <div className="programming-slider-wrapper w-full py-6 sm:py-8 px-2 sm:px-3 lg:px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative ">
          <Carousel
            ref={carouselRef}
            showArrows={true}
            showStatus={false}
            showIndicators={true}
            showThumbs={false}
            infiniteLoop={true}
            autoPlay={true}
            stopOnHover={true}
            interval={4000}
            transitionTime={500}
            swipeable={true}
            emulateTouch={true}
            className="programming-slider"
            key={itemsPerView}
            selectedItem={currentSlide}
            onChange={handleSlideChange}
          >
            {slides.map((slideGroup, index) => (
              <div key={index} className={`grid ${getGridClass()} gap-2 sm:gap-3 lg:gap-4 px-0.5 sm:px-1`}>
                {slideGroup.map((language) => (
                  <LanguageCard key={language._id} language={language} />
                ))}
                {slideGroup.length < itemsPerView && (
                  Array.from({ length: itemsPerView - slideGroup.length }).map((_, i) => (
                    <div key={`empty-${i}`} className="invisible"></div>
                  ))
                )}
              </div>
            ))}
          </Carousel>
          
          <div className="absolute bottom-0 left-0 right-0 flex justify-center items-center gap-2 sm:gap-3 pointer-events-none">
            <div className="flex justify-center items-center gap-2 sm:gap-3 bg-transparent pointer-events-auto">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`custom-dot transition-all duration-300 cursor-pointer ${
                    currentSlide === index ? 'active' : ''
                  }`}
                  onClick={() => handleDotClick(index)}
                  onMouseEnter={(e) => {
                    if (currentSlide !== index) {
                      e.currentTarget.style.backgroundColor = '#94a3b8';
                      e.currentTarget.style.transform = 'scale(1.2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentSlide !== index) {
                      e.currentTarget.style.backgroundColor = '#cbd5e1';
                      e.currentTarget.style.transform = 'scale(1)';
                    }
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProgrammingSlider);