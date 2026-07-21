import React from 'react';

const OutputPanel = ({ output, isRunning }) => {
    const isError = output?.includes('❌ Error') || output?.includes('Error:');

    return (
        <div className="flex-1 p-4 bg-gray-900 dark:bg-gray-950 min-h-[500px] max-h-[500px] overflow-auto">
            {isRunning ? (
                <div className="flex items-center justify-center h-full">
                    <div className="flex flex-col items-center gap-3">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                        <span className="text-gray-400">Running your code...</span>
                    </div>
                </div>
            ) : output ? (
                <pre className={`
                    font-mono text-sm whitespace-pre-wrap break-words
                    ${isError ? 'text-red-400' : 'text-green-400'}
                `}>
                    {output}
                </pre>
            ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center">
                        <div className="text-4xl mb-2">▶️</div>
                        <p>Write some code and click Run</p>
                        <p className="text-sm mt-1">Output will appear here</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OutputPanel;