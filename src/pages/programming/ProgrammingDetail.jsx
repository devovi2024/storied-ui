import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useLanguage } from '../../hooks/useProgramming';
import TopicSidebar from '../../components/programming/TopicSidebar';
import TopicContent from '../../components/programming/TopicContent';
import Breadcrumb from '../../components/programming/Breadcrumb';
import SkeletonLoader from '../../components/programming/SkeletonLoader';
import { FaClock, FaFilePdf, FaShareAlt, FaGithub, FaDiscord } from 'react-icons/fa';

const ProgrammingDetail = () => {
  const { slug } = useParams();
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const contentRef = useRef(null);

  const { data, isLoading, isError } = useLanguage(slug);

  const language = useMemo(() => data?.language, [data]);
  const topics = useMemo(() => language?.topics || [], [language]);

  const sortedTopics = useMemo(() => 
    [...topics].sort((a, b) => a.serial - b.serial),
    [topics]
  );

  useEffect(() => {
    if (topics.length > 0 && !selectedTopic) {
      setSelectedTopic(topics[0]);
    }
  }, [topics]);

  const handleTopicSelect = useCallback((topic) => {
    setSelectedTopic(topic);
    contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handlePrevTopic = useCallback(() => {
    if (!selectedTopic) return;
    const currentIndex = sortedTopics.findIndex(t => t._id === selectedTopic._id);
    if (currentIndex > 0) {
      setSelectedTopic(sortedTopics[currentIndex - 1]);
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedTopic, sortedTopics]);

  const handleNextTopic = useCallback(() => {
    if (!selectedTopic) return;
    const currentIndex = sortedTopics.findIndex(t => t._id === selectedTopic._id);
    if (currentIndex < sortedTopics.length - 1) {
      setSelectedTopic(sortedTopics[currentIndex + 1]);
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedTopic, sortedTopics]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-0 bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="lg:w-1/3 xl:w-1/4 bg-gray-50 border-r border-gray-200 p-4">
            <SkeletonLoader type="sidebar" count={10} />
          </div>
          <div className="lg:w-2/3 xl:w-3/4 p-6">
            <SkeletonLoader type="content" count={8} />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !language) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-gray-800">Language Not Found</h2>
          <p className="text-gray-600 mt-2">The language you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Breadcrumb items={[
          { label: 'Home', path: '/' },
          { label: 'Programming', path: '/programming' },
          { label: language.name }
        ]} />

        <div className="flex flex-col lg:flex-row gap-0 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <aside className="lg:w-1/3 xl:w-1/4 bg-gray-50 border-r border-gray-200">
            <TopicSidebar
              topics={sortedTopics}
              selectedTopic={selectedTopic}
              onTopicSelect={handleTopicSelect}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </aside>

          <main className="lg:w-2/3 xl:w-3/4 p-6 md:p-8 bg-white" ref={contentRef}>
            {/* Language Header */}
            <div className="border-b border-gray-200 pb-6 mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {language.name} Tutorial
              </h1>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <FaClock className="text-gray-400" />
                  Updated {new Date(language.updatedAt).toLocaleDateString('en-US', { 
                    year: 'numeric', month: 'long', day: 'numeric' 
                  })}
                </p>
                <span className="text-sm text-gray-400">•</span>
                <p className="text-sm text-gray-500">{topics.length} topics</p>
              </div>
              <p className="text-gray-600 mt-3 max-w-2xl leading-relaxed">
                {language.description}
              </p>
              
              <div className="flex flex-wrap gap-3 mt-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm shadow-sm">
                  <FaFilePdf /> Buy EPUB/PDF
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  <FaShareAlt /> Share
                </button>
                <a href="#" className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  <FaGithub /> GitHub
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  <FaDiscord /> Discord
                </a>
              </div>
            </div>

            <TopicContent
              topic={selectedTopic}
              totalTopics={sortedTopics.length}
              onPrev={handlePrevTopic}
              onNext={handleNextTopic}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProgrammingDetail);