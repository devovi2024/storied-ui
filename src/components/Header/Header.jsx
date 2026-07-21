// src/components/Header/Header.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {

  FiCode,
} from 'react-icons/fi';

const Header = () => {
  const [textIndex, setTextIndex] = useState(0);
  const words = ['Build', 'Create', 'Innovate', 'Inspire'];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <header className="relative overflow-hidden bg-white">
      <div className="container mx-16 py-12 lg:py-18  ">
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-4 sm:space-y-5 md:space-y-6  lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-800 leading-[1.1]">
              <span className="block">Think.</span>
              <span className="text-amber-600">
                {words[textIndex]}.
              </span>
              <span className="block text-gray-700">Repeat.</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
              A creative playground for developers who love clean code, 
              stunning design, and endless possibilities.
            </p>

      
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
            className="relative flex items-center justify-center mt-8 lg:mt-0"
          >
            <div className="relative size-56 sm:size-64 md:size-80 lg:size-96">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-20 sm:size-24 md:size-28 lg:size-32 rounded-full bg-amber-100 border-2 border-amber-200 flex items-center justify-center">
                  <FiCode className="size-10 sm:size-12 md:size-14 lg:size-16 text-amber-600" />
                </div>
              </div>
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 size-3 sm:size-4 rounded-full bg-amber-400 shadow-lg" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 size-3 sm:size-4 rounded-full bg-orange-400 shadow-lg" />
                <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 size-3 sm:size-4 rounded-full bg-rose-400 shadow-lg" />
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 size-3 sm:size-4 rounded-full bg-amber-400 shadow-lg" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;