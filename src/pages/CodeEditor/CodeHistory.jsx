import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCodeHistory, useDeleteCode } from '../../hooks/useCode';
import Loader from '../../components/common/Loader';
import { format } from 'date-fns';

const CodeHistory = () => {
    const navigate = useNavigate();
    const { data, isLoading, error } = useCodeHistory(20);
    const deleteCodeMutation = useDeleteCode();

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this code record?')) {
            await deleteCodeMutation.mutateAsync(id);
        }
    };

    const getStatusBadge = (status) => {
        const styles = {
            success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
            error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
            timeout: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
        };
        return styles[status] || styles.success;
    };

    if (isLoading) return <Loader fullScreen text="Loading history..." />;
    if (error) return <div className="text-red-500">Error loading history: {error.message}</div>;

    const history = data?.data || [];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            📜 Code History
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Your previously executed code snippets
                        </p>
                    </div>
                    
                    <button
                        onClick={() => navigate('/code/editor')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        New Code
                    </button>
                </div>

                {/* History List */}
                {history.length === 0 ? (
                    <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                        <div className="text-6xl mb-4">📭</div>
                        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                            No code history yet
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">
                            Start writing and running code to see your history here
                        </p>
                        <button
                            onClick={() => navigate('/code/editor')}
                            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Go to Code Editor
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {history.map((item) => (
                            <div
                                key={item._id}
                                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 hover:shadow-xl transition-shadow cursor-pointer"
                                onClick={() => navigate(`/code/${item._id}`)}
                            >
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(item.status)}`}>
                                                {item.status.toUpperCase()}
                                            </span>
                                            <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-xs font-medium">
                                                {item.language.toUpperCase()}
                                            </span>
                                            {item.executionTime && (
                                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                                    ⚡ {item.executionTime}ms
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-2 text-gray-700 dark:text-gray-300 truncate">
                                            {item.code?.substring(0, 100)}
                                            {item.code?.length > 100 && '...'}
                                        </p>
                                    </div>
                                    
                                    <div className="flex items-center gap-4 flex-shrink-0">
                                        <span className="text-sm text-gray-500 dark:text-gray-400">
                                            {format(new Date(item.createdAt), 'MMM d, yyyy h:mm a')}
                                        </span>
                                        
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleDelete(item._id);
                                            }}
                                            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                                            disabled={deleteCodeMutation.isPending}
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CodeHistory;