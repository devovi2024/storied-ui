import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTopic } from '../../hooks/useProgramming';
import Breadcrumb from '../../components/programming/Breadcrumb';
import SkeletonLoader from '../../components/programming/SkeletonLoader';
import { FaArrowLeft, FaCalendar, FaBook, FaImage } from 'react-icons/fa';

const ImageGallery = React.memo(({ images, title }) => {
  if (!images?.length) return null;
  
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <FaImage className="text-blue-500" />
        Images
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${title} - ${index + 1}`}
            className="w-full h-48 object-cover rounded-lg border border-gray-200 hover:scale-105 transition-transform duration-200 cursor-pointer shadow-sm"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
});

const ProgrammingTopic = () => {
  const { languageSlug, topicSlug } = useParams();
  const { data, isLoading, isError } = useTopic(languageSlug, topicSlug);

  const { language, topic } = useMemo(() => {
    return data || { language: null, topic: null };
  }, [data]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <SkeletonLoader type="content" className="w-48" />
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <SkeletonLoader type="content" count={10} />
        </div>
      </div>
    );
  }

  if (isError || !topic) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
          <div className="text-6xl mb-4">📄</div>
          <h2 className="text-2xl font-bold text-gray-800">Topic Not Found</h2>
          <p className="text-gray-600 mt-2">The topic you're looking for doesn't exist.</p>
          <Link
            to={`/programming/${languageSlug}`}
            className="inline-block mt-6 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Topics
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Programming', path: '/programming' },
          { label: language.name, path: `/programming/${language.slug}` },
          { label: topic.title }
        ]} />

        <article className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                    Topic #{topic.serial}
                  </span>
                  <span className="text-sm text-gray-400 flex items-center gap-1">
                    <FaCalendar className="text-gray-300" />
                    {new Date(topic.updatedAt).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'short', day: 'numeric'
                    })}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                  {topic.title}
                </h1>
              </div>
              
              <Link
                to={`/programming/${language.slug}`}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <FaArrowLeft className="text-xs" />
                All Topics
              </Link>
            </div>

            <div className="prose max-w-none text-gray-700">
              <div className="whitespace-pre-wrap leading-relaxed text-base">
                {topic.article}
              </div>
            </div>

            <ImageGallery images={topic.images} title={topic.title} />

            <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <FaBook className="text-blue-500" />
                  {language.name}
                </span>
              </div>
              <Link
                to={`/programming/${language.slug}`}
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 text-sm"
              >
                Back to Topics <FaArrowLeft className="text-xs" />
              </Link>
            </div>
          </div>
        </article>

        {/* Topic Navigation */}
        {(topic.prevTopic || topic.nextTopic) && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topic.prevTopic && (
              <Link
                to={`/programming/${languageSlug}/topic/${topic.prevTopic.slug}`}
                className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:border-blue-200 transition-colors group"
              >
                <span className="text-xs text-gray-400">Previous</span>
                <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                  {topic.prevTopic.title}
                </p>
              </Link>
            )}
            {topic.nextTopic && (
              <Link
                to={`/programming/${languageSlug}/topic/${topic.nextTopic.slug}`}
                className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:border-blue-200 transition-colors group text-right ml-auto"
              >
                <span className="text-xs text-gray-400">Next</span>
                <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                  {topic.nextTopic.title}
                </p>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(ProgrammingTopic);