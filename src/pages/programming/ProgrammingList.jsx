import React, { useState, useCallback } from 'react';
import { useLanguages } from '../../hooks/useProgramming';
import LanguageList from '../../components/programming/LanguageList';
import Pagination from '../../components/programming/Pagination';
import SearchBar from '../../components/programming/SearchBar';
import SkeletonLoader from '../../components/programming/SkeletonLoader';
import { FaCode } from 'react-icons/fa';

const ProgrammingList = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const limit = 9;

  const { data, isLoading, isError } = useLanguages({ page, limit, search });

  const handleSearch = useCallback((value) => {
    setSearch(value);
    setPage(1);
  }, []);

  const { languages, total, totalPages } = data || { languages: [], total: 0, totalPages: 0 };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <SkeletonLoader type="content" className="w-64" />
          <SkeletonLoader type="content" className="w-72 h-12" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <SkeletonLoader key={i} type="card" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12 bg-red-50 rounded-2xl border border-red-200">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800">Failed to Load Languages</h2>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center gap-3">
              <FaCode className="text-blue-600" />
              Programming Languages
            </h1>
            <p className="text-gray-500 mt-1">
              {total > 0 && `${total} language${total > 1 ? 's' : ''} available`}
            </p>
          </div>
          
          <SearchBar
            value={search}
            onChange={handleSearch}
            onClear={() => handleSearch('')}
            placeholder="Search languages..."
            className="w-full sm:w-72"
          />
        </div>

        <LanguageList languages={languages} emptyMessage="No programming languages found." />

        {totalPages > 1 && (
          <div className="mt-10">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(ProgrammingList);