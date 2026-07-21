import React from 'react';

const LanguageSelector = ({ languages, selectedLanguage, onLanguageChange }) => {
    const languageIcons = {
        javascript: '🟨',
        python: '🐍'
    };

    return (
        <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
                <button
                    key={lang.id}
                    onClick={() => onLanguageChange(lang.id)}
                    className={`
                        px-4 py-2 rounded-lg font-medium transition-all duration-200
                        flex items-center gap-2
                        ${selectedLanguage === lang.id
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                            : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                        }
                    `}
                >
                    <span>{languageIcons[lang.id] || '📝'}</span>
                    <span>{lang.name}</span>
                    <span className="text-xs opacity-75">
                        ({lang.version})
                    </span>
                </button>
            ))}
        </div>
    );
};

export default LanguageSelector;