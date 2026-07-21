import React, { useState } from 'react';
import { CollapsibleSection } from './CollapsibleSection';
import { CodeBlock } from './CodeBlock';
import { Toggle } from './Toggle';
import { FiInfo } from 'react-icons/fi';

export const ActContent = ({ actData }) => {
  if (!actData) return <div className="text-gray-500">Select an Act from the sidebar</div>;

  const { content } = actData;
  const [showExtra, setShowExtra] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 animate-fadeIn">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
          <span>{content.title.split(' ')[0]}</span>
          <span className="text-blue-600">{content.title.split(' ').slice(1).join(' ')}</span>
        </h1>
        <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed border-l-4 border-blue-500 pl-4 bg-blue-50/50 py-2 rounded-r">
          {content.description}
        </p>
      </div>

      {/* Toggle for extra content */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-3 bg-gray-50 rounded-xl border border-gray-200">
        <Toggle label="🔍 Show extra examples" defaultChecked={false} onChange={setShowExtra} />
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <FiInfo className="text-blue-500" /> Toggle for more details
        </span>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {content.sections.map((section, idx) => {
          const hasItems = section.items && section.items.length > 0;
          const hasCode = section.code && section.language;
          const sectionKey = `${actData.id}-section-${idx}`;
          return (
            <CollapsibleSection
              key={sectionKey}
              title={section.title}
              icon={FiInfo}
              defaultOpen={idx < 2}
            >
              {hasItems && (
                <ul className="space-y-1.5 list-disc list-inside marker:text-blue-500">
                  {section.items.map((item, i) => (
                    <li key={`${sectionKey}-item-${i}`} className="text-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {hasCode && (
                <div className="mt-3">
                  <CodeBlock code={section.code} language={section.language} />
                </div>
              )}
              {showExtra && hasItems && (
                <div className="mt-3 p-3 bg-blue-50/70 rounded-lg border border-blue-100 text-xs text-gray-600 flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">💡</span>
                  <span>
                    Extra insight: This topic is critical for production-grade APIs. Practice with real
                    examples.
                  </span>
                </div>
              )}
            </CollapsibleSection>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 text-sm text-gray-600 flex items-center gap-3">
        <span className="text-2xl">🧠</span>
        <span>Pro tip: Bookmark this Act and revisit it as you build your own API projects.</span>
      </div>
    </div>
  );
};

export default ActContent;