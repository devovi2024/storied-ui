import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTopic } from '../hooks/useProgramming';
import Loader from '../components/common/Loader';
import Skeleton from '../components/common/Skeleton';

const ProgrammingTopic = () => {
  const { languageSlug, topicSlug } = useParams();

  const { data, isLoading, isError } = useTopic(languageSlug, topicSlug);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Skeleton variant="title" width="200px" />
        <Skeleton variant="title" width="300px" className="mt-4" />
        <Skeleton count={6} className="mt-4" />
      </div>
    );
  }

  if (isError || !data?.topic) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800">Topic Not Found</h2>
        <Link
          to={`/programming/${languageSlug}`}
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          Back to Language
        </Link>
      </div>
    );
  }

  const { language, topic } = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/programming" className="hover:text-blue-600">Programming</Link>
        <span>/</span>
        <Link to={`/programming/${language.slug}`} className="hover:text-blue-600">
          {language.name}
        </Link>
        <span>/</span>
        <span className="text-gray-800">{topic.title}</span>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded">
            Topic #{topic.serial}
          </span>
          <h1 className="text-2xl font-bold text-gray-800">{topic.title}</h1>
        </div>

        <div className="prose max-w-none">
          <p className="text-gray-700 whitespace-pre-wrap">{topic.article}</p>
        </div>

        {topic.images && topic.images.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Images</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {topic.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${topic.title} - ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg border border-gray-200"
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between">
          <Link
            to={`/programming/${language.slug}`}
            className="text-blue-600 hover:underline"
          >
            Back to Topics
          </Link>
          <span className="text-sm text-gray-400">
            Updated: {new Date(topic.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgrammingTopic;