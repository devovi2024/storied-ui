import React from 'react';
import { Link } from 'react-router-dom';
import { FaBook } from 'react-icons/fa';

const LanguageCard = React.memo(({ language }) => (
  <Link
    to={`/programming/${language.slug}`}
    className="group block bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-1"
  >
    <div className="flex items-center gap-3 mb-3">
      {language.icon ? (
        <img 
          src={language.icon} 
          alt={language.name} 
          className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 group-hover:border-blue-400 transition-colors"
          loading="lazy"
        />
      ) : (
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
          {language.name.charAt(0)}
        </div>
      )}
      <h2 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
        {language.name}
      </h2>
    </div>
    
    <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
      {language.description}
    </p>
    
    <div className="mt-4 flex items-center justify-between text-sm">
      <span className="text-gray-500 flex items-center gap-1">
        <FaBook className="text-blue-500" />
        {language.topics?.length || 0} topics
      </span>
      <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
        Learn More →
      </span>
    </div>
  </Link>
));

LanguageCard.displayName = 'LanguageCard';
export default LanguageCard;