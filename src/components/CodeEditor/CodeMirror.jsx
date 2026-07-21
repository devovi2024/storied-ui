import React, { useEffect, useRef } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { dracula } from '@uiw/codemirror-theme-dracula';
import { githubLight } from '@uiw/codemirror-theme-github';
import useUIStore from '../../store/useUIStore';

const CodeMirrorEditor = ({ value, onChange, language, readOnly = false }) => {
    const { isDarkMode } = useUIStore();
    const editorRef = useRef(null);

    const getLanguageExtension = () => {
        switch (language) {
            case 'python':
                return python();
            case 'javascript':
            default:
                return javascript({ jsx: true });
        }
    };

    const handleChange = (value) => {
        if (!readOnly) {
            onChange(value);
        }
    };

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Ctrl+Enter to run code
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                const runButton = document.querySelector('[data-run-code]');
                if (runButton) runButton.click();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="h-[31.25rem] overflow-hidden">
            <CodeMirror
                ref={editorRef}
                value={value}
                height="500px"
                theme={isDarkMode ? dracula : githubLight}
                extensions={[getLanguageExtension()]}
                onChange={handleChange}
                readOnly={readOnly}
                className="h-full"
                basicSetup={{
                    lineNumbers: true,
                    highlightActiveLineGutter: true,
                    highlightActiveLine: true,
                    foldGutter: true,
                    dropCursor: true,
                    allowMultipleSelections: true,
                    indentOnInput: true,
                    syntaxHighlighting: true,
                    bracketMatching: true,
                    closeBrackets: true,
                    autocompletion: true,
                    rectangularSelection: true,
                    crosshairCursor: true,
                    highlightSelectionMatches: true,
                    closeBracketsKeymap: true,
                    defaultKeymap: true,
                    searchKeymap: true,
                    historyKeymap: true,
                    foldKeymap: true,
                    completionKeymap: true,
                    lintKeymap: true,
                }}
            />
        </div>
    );
};

export default CodeMirrorEditor;