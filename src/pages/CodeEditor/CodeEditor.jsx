import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRunCode, useLanguages } from '../../hooks/useCode';
import CodeMirror from '../../components/CodeEditor/CodeMirror';
import LanguageSelector from '../../components/CodeEditor/LanguageSelector';
import OutputPanel from '../../components/CodeEditor/OutputPanel';
import CodeControls from '../../components/CodeEditor/CodeControls';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';

const CodeEditor = () => {
    const navigate = useNavigate();
    const [code, setCode] = useState(`// Write your code here
console.log('Hello World!');
`);
    const [language, setLanguage] = useState('javascript');
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [executionTime, setExecutionTime] = useState(null);

    const { data: languagesData, isLoading: languagesLoading, error: languagesError } = useLanguages();
    const runCodeMutation = useRunCode();

    // Fallback languages যদি API fail করে
    const fallbackLanguages = [
        { id: 'javascript', name: 'JavaScript', version: 'Node.js' },
        { id: 'python', name: 'Python', version: '3.10' }
    ];

    const languages = languagesData?.data || fallbackLanguages;

    // ল্যাঙ্গুয়েজ পরিবর্তনে ডিফল্ট কোড সেট করুন
    useEffect(() => {
        const defaultCodes = {
            javascript: `// Write your JavaScript code here
console.log('Hello World!');

// Example: Calculate sum
const a = 10;
const b = 20;
console.log('Sum:', a + b);

// Array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log('Doubled:', doubled);
`,
            python: `# Write your Python code here
print("Hello World!")

# Example: Calculate sum
a = 10
b = 20
print("Sum:", a + b)

# List comprehension
numbers = [1, 2, 3, 4, 5]
doubled = [n * 2 for n in numbers]
print("Doubled:", doubled)
`
        };

        setCode(defaultCodes[language] || defaultCodes.javascript);
    }, [language]);

    const handleRunCode = async () => {
        if (!code.trim()) {
            setOutput('⚠️ Please write some code first!');
            return;
        }

        // Check if user is logged in
            const token = localStorage.getItem('token');
            console.log('CodeEditor: run invoked, tokenExists=', !!token);
            if (!token) {
                console.warn('CodeEditor: no token, redirecting to login');
                setOutput('❌ Please login to run code');
                toast.error('Please login to run code');
                navigate('/login');
                return;
            }

        setIsRunning(true);
        setOutput('⏳ Executing code...');
        setExecutionTime(null);

        try {
            const result = await runCodeMutation.mutateAsync({ code, language });
            const executionData = result?.data ?? result;
            const isExecutionSuccess = executionData?.success === true;
            const outputText = executionData?.output || executionData?.data?.output || '';
            const executionTimeValue = executionData?.executionTime ?? executionData?.data?.executionTime ?? null;
            const errorText = executionData?.error || executionData?.data?.error || executionData?.message || 'Unknown error occurred';
            
            if (isExecutionSuccess) {
                setOutput(outputText || '✅ Code executed successfully (no output)');
                setExecutionTime(executionTimeValue);
                toast.success('Code executed successfully! 🚀');
            } else {
                setOutput(`❌ Error:\n${errorText}`);
                toast.error(errorText);
            }
        } catch (error) {
            console.error('Run code error:', error);
            
            if (error.response?.status === 401 || error.response?.status === 403) {
                setOutput('❌ Please login to run code');
                toast.error('Please login to run code');
                navigate('/login');
            } else if (error.response?.status === 400) {
                setOutput(`❌ ${error.response.data.error || 'Invalid request'}`);
                toast.error(error.response.data.error || 'Invalid request');
            } else {
                setOutput(`❌ Error:\n${error.message}`);
                toast.error('Failed to execute code: ' + error.message);
            }
        } finally {
            setIsRunning(false);
        }
    };

    const handleClear = () => {
        setCode('');
        setOutput('');
        setExecutionTime(null);
        toast.success('Cleared all!');
    };

    const handleCopyCode = () => {
        if (code) {
            navigator.clipboard.writeText(code);
            toast.success('Code copied to clipboard!');
        }
    };

    const handleLanguageChange = (newLanguage) => {
        setLanguage(newLanguage);
        setOutput('');
        setExecutionTime(null);
    };

    if (languagesLoading) {
        return <Loader fullScreen text="Loading Code Editor..." />;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            💻 Code Editor
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Write, run, and test your code in multiple languages
                        </p>
                        {languagesError && (
                            <p className="text-yellow-600 dark:text-yellow-400 text-sm mt-1">
                                ⚠️ Using default languages (API unavailable)
                            </p>
                        )}
                    </div>
                    
                    <button
                        onClick={() => navigate('/code/history')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        View History
                    </button>
                </div>

                {/* Language Selector */}
                <div className="mb-4">
                    <LanguageSelector
                        languages={languages}
                        selectedLanguage={language}
                        onLanguageChange={handleLanguageChange}
                    />
                </div>

                {/* Code Editor & Output */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Code Input */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                        <div className="p-4 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600 flex justify-between items-center">
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                                📝 Code
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                {language.toUpperCase()}
                            </span>
                        </div>
                        <CodeMirror
                            value={code}
                            onChange={setCode}
                            language={language}
                            readOnly={isRunning}
                        />
                    </div>

                    {/* Output Panel */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
                        <div className="p-4 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600 flex justify-between items-center">
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                                📤 Output
                            </span>
                            {executionTime !== null && (
                                <span className="text-sm text-green-600 dark:text-green-400">
                                    ⚡ {executionTime}ms
                                </span>
                            )}
                        </div>
                        <OutputPanel output={output} isRunning={isRunning} />
                    </div>
                </div>

                {/* Controls */}
                <div className="mt-4">
                    <CodeControls
                        onRun={handleRunCode}
                        onClear={handleClear}
                        onCopy={handleCopyCode}
                        isRunning={isRunning}
                        hasCode={!!code.trim()}
                    />
                </div>

                {/* Keyboard Shortcuts Info */}
                <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        ⌨️ Keyboard Shortcuts
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">Ctrl + Enter</kbd>
                        <span>Run Code</span>
                        <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">Ctrl + S</kbd>
                        <span>Save Code</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;