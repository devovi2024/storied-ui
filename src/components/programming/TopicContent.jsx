import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const TopicContent = React.memo(({ 
  topic, 
  totalTopics, 
  onPrev, 
  onNext,
  showNavigation = true 
}) => {
  if (!topic) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <div className="text-6xl mb-4">📖</div>
        <p className="text-gray-500 text-lg">Select a topic to start learning</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium">
          Topic {topic.serial}
        </span>
        <span className="text-sm text-gray-400">of {totalTopics}</span>
      </div>
      
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        {topic.title}
      </h2>
      
      <div className="prose max-w-none text-gray-700 leading-relaxed">
        <p className="whitespace-pre-wrap">
          {topic.article}
        </p>
      </div>

      {/* Images */}
      {topic.images?.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Images</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {topic.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${topic.title} - ${index + 1}`}
                className="w-full h-40 object-cover rounded-lg border border-gray-200 hover:scale-105 transition-transform duration-200 cursor-pointer"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      {showNavigation && (
        <nav className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-gray-500">
            {topic.serial} / {totalTopics}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onPrev}
              disabled={topic.serial <= 1}
              className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50 transition-colors flex items-center gap-1 text-sm"
            >
              <FaChevronLeft className="text-xs" /> Previous
            </button>
            <button
              onClick={onNext}
              disabled={topic.serial >= totalTopics}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-40 hover:bg-blue-700 transition-colors flex items-center gap-1 text-sm"
            >
              Next <FaChevronRight className="text-xs" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
});

TopicContent.displayName = 'TopicContent';
export default TopicContent;