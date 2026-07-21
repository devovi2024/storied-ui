import { useRef, useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCode,
  FiLayers,
  FiAward,
  FiUsers,
  FiGlobe,
  FiCpu,
  FiDatabase,
  FiCloud,
} from 'react-icons/fi';

const slidingImages = [
  "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
];

class ProjectsData {
  static stats = [
    { icon: FiCode, label: "Questions", value: "∞" },
    { icon: FiUsers, label: "Perspectives", value: "42" },
    { icon: FiAward, label: "Insights", value: "77" },
    { icon: FiGlobe, label: "Reflections", value: "23" }
  ];

  static techs = [
    { name: "React", icon: FiCode, color: "text-blue-600" },
    { name: "Node.js", icon: FiCpu, color: "text-green-600" },
    { name: "Python", icon: FiDatabase, color: "text-yellow-600" },
    { name: "Docker", icon: FiCloud, color: "text-blue-500" },
    { name: "GraphQL", icon: FiLayers, color: "text-pink-600" },
    { name: "MongoDB", icon: FiDatabase, color: "text-green-500" }
  ];

  static getStats = () => ProjectsData.stats;
  static getTechs = () => ProjectsData.techs;
  static getSlidingImages = () => slidingImages;
}

const CardOne = () => {
  const cardRef = useRef(null);

  return (
    <div ref={cardRef} className="relative bg-linear-to-br from-teal-50 via-white to-cyan-50 p-8 rounded-2xl shadow-lg h-full flex flex-col">
      <div className="absolute -top-40 -right-40 size-80 bg-teal-200/30 blur-3xl rounded-full" />
      <div className="absolute -bottom-40 -left-40 size-80 bg-cyan-200/20 blur-3xl rounded-full" />

      <div className="relative z-10 flex-1 flex flex-col">

        <h3 className="text-3xl font-bold text-gray-800 mb-3">
          Build <span className="text-teal-600">Projects</span>
        </h3>

        <p className="text-gray-600 leading-relaxed flex-1">
          The goal is not just to build, 
          but to build with purpose and meaning.
          Every project should solve a real problem,
          every design should tell a story,
          and every line of code should matter.
        </p>

        <Link to="/projects" className="">
          <button className="group relative inline-flex items-center gap-3 px-8 py-3 bg-teal-600 text-white rounded-full font-semibold shadow-xl shadow-teal-600/30 hover:shadow-teal-600/50 transition-all duration-300 overflow-hidden w-full sm:w-auto">
            <span className="relative z-10 flex items-center gap-3">
              Discover
              <FiArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-teal-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </Link>
      </div>
    </div>
  );
};

const CardTwo = () => {
  const cardRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const images = useMemo(() => ProjectsData.getSlidingImages(), []);

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isHovered, images.length]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-white overflow-hidden rounded-2xl shadow-lg h-full"
    >
      <div className="relative h-72 md:h-80 overflow-hidden">
        <div
          className="flex h-full transition-all duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, idx) => (
            <div key={idx} className="w-full shrink-0 h-full">
              <img
                src={img}
                alt={`Slide ${idx + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === idx
                  ? 'w-8 h-1.5 bg-white shadow-lg'
                  : 'size-1.5 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs font-medium z-20">
          {currentIndex + 1} / {images.length}
        </div>

        <div className="absolute bottom-16 left-6 z-20">
          <span className="inline-block px-3 py-1 bg-rose-500/80 backdrop-blur-sm text-white text-xs font-bold rounded-full mb-2">
            Portfolio Showcase
          </span>
          <h3 className="text-2xl font-bold text-white drop-shadow-lg">
            Featured Projects
          </h3>
        </div>
      </div>
    </div>
  );
};

const CardThree = () => {
  const cardRef = useRef(null);
  const stats = useMemo(() => ProjectsData.getStats(), []);

  return (
    <div ref={cardRef} className="relative bg-linear-to-br from-indigo-300 via-blue-300 to-purple-100 p-6 rounded-2xl shadow-lg h-full">
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-white/40" />
        <div className="absolute bottom-0 right-0 w-1/2 h-full bg-white/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col">
    

        <div className="grid grid-cols-2 gap-4 flex-1">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg flex flex-col items-center justify-center">
              <stat.icon className="size-6 text-amber-700 mb-2" />
              <div className="text-xl font-bold text-gray-800">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CardFour = () => {
  const cardRef = useRef(null);
  const techs = useMemo(() => ProjectsData.getTechs(), []);

  return (
    <div ref={cardRef} className="relative bg-white p-6 rounded-2xl shadow-lg h-full">
      <div className="absolute inset-0 bg-linear-to-r from-amber-200/20 via-yellow-200/20 to-orange-200/20 opacity-50 rounded-2xl" />

      <div className="relative z-10 h-full flex flex-col">
  

        <div className="grid grid-cols-2 gap-3 flex-1">
          {techs.map((tech, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 shadow-sm">
              <tech.icon className={`size-5 ${tech.color}`} />
              <span className="text-sm font-medium text-gray-700">{tech.name}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <span className="text-xs text-gray-500">+ 20 more technologies</span>
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 overflow-hidden bg-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 size-125 bg-teal-100/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 size-125 bg-amber-100/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CardOne />
          <CardThree />
          <CardFour />
          <CardTwo />
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;