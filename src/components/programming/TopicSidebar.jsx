import React, { useState, useMemo, useCallback } from 'react';
import { FaBookOpen, FaSearch } from 'react-icons/fa';
import Pagination from './Pagination';

const TopicItem = React.memo(({ topic, isActive, onClick }) => (
  <li>
    <button
      onClick={() => onClick(topic)}
      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all duration-200 flex items-center gap-2 ${
        isActive
          ? 'bg-blue-50 text-blue-700 font-medium shadow-sm'
          : 'hover:bg-gray-100 text-gray-700 hover:pl-4'
      }`}
    >
      <span className="text-gray-400 text-xs font-mono w-6 flex-shrink-0">
        {topic.serial}.
      </span>
      <span className="truncate">{topic.title}</span>
    </button>
  </li>
));

const TopicSidebar = React.memo(({ 
  topics, 
  selectedTopic, 
  onTopicSelect,
  searchQuery,
  onSearchChange,
  itemsPerPage = 10
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Filter and paginate topics
  const filteredTopics = useMemo(() => {
    if (!searchQuery) return topics;
    return topics.filter(topic =>
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.article?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [topics, searchQuery]);

  const paginatedTopics = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTopics.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTopics, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredTopics.length / itemsPerPage);

  const handleTopicClick = useCallback((topic) => {
    onTopicSelect(topic);
  }, [onTopicSelect]);

  return (
    <div className="sticky top-24">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <FaBookOpen className="text-blue-600" />
          Table of Contents
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {filteredTopics.length} topic{filteredTopics.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-200 bg-white">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-sm"
          />
        </div>
      </div>

      {/* Topics List */}
      <div className="p-2 max-h-[500px] overflow-y-auto custom-scrollbar">
        {filteredTopics.length === 0 ? (
          <p className="text-gray-500 text-sm p-3 text-center">No topics found</p>
        ) : (
          <ul className="space-y-0.5">
            {paginatedTopics.map((topic) => (
              <TopicItem
                key={topic._id}
                topic={topic}
                isActive={selectedTopic?._id === topic._id}
                onClick={handleTopicClick}
              />
            ))}
          </ul>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-3 border-t border-gray-200 bg-white">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            variant="compact"
          />
        </div>
      )}
    </div>
  );
});

TopicSidebar.displayName = 'TopicSidebar';
export default TopicSidebar;