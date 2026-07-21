import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useProgramming';
import Skeleton from '../components/common/Skeleton';
import { FaChevronLeft, FaChevronRight, FaBookOpen, FaSearch, FaShareAlt, FaFilePdf, FaGithub, FaDiscord } from 'react-icons/fa';

const ProgrammingDetail = () => {
  const { slug } = useParams();
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const topicsPerPage = 10;

  const { data, isLoading, isError } = useLanguage(slug);

  useEffect(() => {
    if (data?.language?.topics?.length > 0 && !selectedTopic) {
      setSelectedTopic(data.language.topics[0]);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-0">
          <div className="lg:w-1/3 xl:w-1/4 bg-white border-r border-gray-200 p-4">
            <Skeleton variant="title" width="100%" className="h-8" />
            <div className="mt-4 space-y-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <Skeleton key={i} width="100%" height="32px" />
              ))}
            </div>
          </div>
          <div className="lg:w-2/3 xl:w-3/4 p-6">
            <Skeleton variant="title" width="60%" className="h-10" />
            <Skeleton width="40%" className="mt-2" />
            <Skeleton count={6} className="mt-4" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !data?.language) {
    return (
      <div className="text-center py-20 bg-gray-50">
        <div className="max-w-md mx-auto bg-white rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-800">Language Not Found</h2>
          <p className="text-gray-600 mt-2">The language you're looking for doesn't exist.</p>
          <Link to="/programming" className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Back to Languages
          </Link>
        </div>
      </div>
    );
  }

  const language = data.language;
  const topics = language.topics || [];
  const sortedTopics = [...topics].sort((a, b) => a.serial - b.serial);

  // Filter topics based on search
  const filteredTopics = sortedTopics.filter(topic =>
    topic.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTopics.length / topicsPerPage);
  const startIndex = (currentPage - 1) * topicsPerPage;
  const paginatedTopics = filteredTopics.slice(startIndex, startIndex + topicsPerPage);

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevTopic = () => {
    if (selectedTopic) {
      const currentIndex = filteredTopics.findIndex(t => t._id === selectedTopic._id);
      if (currentIndex > 0) {
        setSelectedTopic(filteredTopics[currentIndex - 1]);
      }
    }
  };

  const handleNextTopic = () => {
    if (selectedTopic) {
      const currentIndex = filteredTopics.findIndex(t => t._id === selectedTopic._id);
      if (currentIndex < filteredTopics.length - 1) {
        setSelectedTopic(filteredTopics[currentIndex + 1]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/programming" className="hover:text-blue-600">Programming</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700 font-medium">{language.name}</span>
        </div>

        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row gap-0 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          {/* Sidebar */}
          <aside className="lg:w-1/3 xl:w-1/4 bg-gray-50 border-r border-gray-200">
            <div className="sticky top-24">
              <div className="p-4 border-b border-gray-200 bg-white">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <FaBookOpen className="text-blue-600" />
                  Table of Contents
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {filteredTopics.length} topics
                </p>
              </div>

              {/* Search */}
              <div className="p-3 border-b border-gray-200 bg-white">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search in the tutorial..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-sm"
                  />
                </div>
              </div>

              {/* Topics List */}
              <div className="p-2 max-h-[500px] overflow-y-auto custom-scrollbar">
                {filteredTopics.length === 0 ? (
                  <p className="text-gray-500 text-sm p-3">No topics match your search.</p>
                ) : (
                  <ul className="space-y-0.5">
                    {paginatedTopics.map((topic) => (
                      <li key={topic._id}>
                        <button
                          onClick={() => handleTopicClick(topic)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                            selectedTopic?._id === topic._id
                              ? 'bg-blue-50 text-blue-700 font-medium'
                              : 'hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          <span className="text-gray-400 text-xs font-mono w-6">
                            {topic.serial}.
                          </span>
                          <span className="truncate">{topic.title}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Sidebar Pagination */}
              {totalPages > 1 && (
                <div className="p-3 border-t border-gray-200 flex items-center justify-between bg-white">
                  <button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    Prev
                  </button>
                  <span className="text-sm text-gray-600">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:w-2/3 xl:w-3/4 p-6 md:p-8 bg-white">
            {selectedTopic ? (
              <div className="animate-fade-in">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6 mb-6">
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    The {language.name} Tutorial
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">
                    Last updated on {new Date(language.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <p className="text-gray-600 mt-2 max-w-2xl">
                    {language.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      <FaFilePdf /> Buy EPUB/PDF
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <FaShareAlt /> Share
                    </button>
                    <a href="#" className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <FaGithub /> GitHub
                    </a>
                    <a href="#" className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <FaDiscord /> Discord Chat
                    </a>
                  </div>
                </div>

                {/* Topic Content */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium">
                      Topic {selectedTopic.serial}
                    </span>
                    <span className="text-sm text-gray-400">of {filteredTopics.length}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    {selectedTopic.title}
                  </h2>
                  <div className="prose max-w-none text-gray-700">
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {selectedTopic.article}
                    </p>
                  </div>

                  {/* Images */}
                  {selectedTopic.images && selectedTopic.images.length > 0 && (
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">Images</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {selectedTopic.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`${selectedTopic.title} - ${index + 1}`}
                            className="w-full h-40 object-cover rounded-lg border border-gray-200 hover:scale-105 transition-transform duration-200"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-sm text-gray-500">
                      {selectedTopic.serial} / {filteredTopics.length}
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handlePrevTopic}
                        disabled={!filteredTopics.length || selectedTopic.serial <= 1}
                        className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50 transition-colors flex items-center gap-1 text-sm"
                      >
                        <FaChevronLeft className="text-xs" /> Previous
                      </button>
                      <button
                        onClick={handleNextTopic}
                        disabled={!filteredTopics.length || selectedTopic.serial >= filteredTopics.length}
                        className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-40 hover:bg-blue-700 transition-colors flex items-center gap-1 text-sm"
                      >
                        Next <FaChevronRight className="text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <FaBookOpen className="text-6xl text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Select a topic from the sidebar to start learning.</p>
              </div>
            )}
          </main>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ProgrammingDetail;