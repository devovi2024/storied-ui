import React from 'react';
import LanguageCard from './LanguageCard';

const LanguageList = React.memo(({ languages, emptyMessage = 'No languages found' }) => {
  if (!languages?.length) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {languages.map((language) => (
        <LanguageCard key={language._id} language={language} />
      ))}
    </div>
  );
});

LanguageList.displayName = 'LanguageList';
export default LanguageList;