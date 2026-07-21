// src/components/CodeEditor/CodeEditorSection.jsx
import { useState, useRef, useEffect } from 'react';
import {
  FiCode,
  FiPlay,
} from 'react-icons/fi';

const CodeEditorSection = () => {
  const sectionRef = useRef(null);
  const [displayText, setDisplayText] = useState('');
  const fullCodeSnippet = `function create(idea) {\n  return idea + ' → reality';\n}\n\nconst philosophy = create('code');\nconsole.log(philosophy);`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullCodeSnippet.length) {
        setDisplayText(fullCodeSnippet.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [fullCodeSnippet]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white">
      <div className="container mx-16 py-12 lg:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className=" md:space-y-6">
       

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              Where Logic meets
              <br />
              Creativity
            </h2>
            <p className="text-sm sm:text-base text-gray-800 max-w-md leading-relaxed">
              Code speaks the language of thought. 
              Every line asks, every function answers. 
              Write, run, and watch ideas come alive.
            </p>

            <div className="flex gap-4 sm:gap-6 pt-2">
              <div>
               
                <div className="text-[10px] sm:text-xs text-gray-500">Possibilities</div>
              </div>
              <div>
             
                <div className="text-[10px] sm:text-xs text-gray-500">Answers</div>
              </div>
              <div>
                
                <div className="text-[10px] sm:text-xs text-gray-500">Languages</div>
              </div>
            </div>
          </div>

          <div className="space-y-5 py-10 md:space-y-6">
            <div className="relative bg-gray-50 rounded-2xl p-4 sm:p-6 border border-gray-200">
              <div className="relative w-full max-w-sm mx-auto aspect-square flex items-center justify-center">
                <div className="size-32 sm:size-40 md:size-48 rounded-full bg-gray-100 flex items-center justify-center">
                  <FiCode className="size-16 sm:size-20 md:size-24 text-gray-400" />
                </div>
              </div>
            </div>

            <div className="relative bg-gray-50 rounded-xl p-3 sm:p-4 border border-gray-200 font-mono text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-gray-500 border-b border-gray-200 pb-2 mb-3">
                <div className="flex gap-1.5">
                  <div className="size-2.5 sm:size-3 rounded-full bg-red-400" />
                  <div className="size-2.5 sm:size-3 rounded-full bg-amber-400" />
                  <div className="size-2.5 sm:size-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] sm:text-xs">editor.js</span>
                <span className="ml-auto text-[10px] sm:text-xs flex items-center gap-1">
                  <FiPlay className="size-2.5 sm:size-3" /> live
                </span>
              </div>
              <pre className="text-gray-800 whitespace-pre-wrap break-words min-h-[60px] sm:min-h-[80px] text-xs sm:text-sm">
                <code>{displayText}</code>
                <span className="inline-block w-0.5 h-3 sm:h-4 bg-orange-500 ml-0.5 animate-pulse" />
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodeEditorSection;