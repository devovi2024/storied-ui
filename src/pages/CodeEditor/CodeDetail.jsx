import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCodeDetails, useDeleteCode } from '../../hooks/useCode';
import Loader from '../../components/common/Loader';
import { format } from 'date-fns';

const CodeDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data, isLoading, error } = useCodeDetails(id);
    const deleteCodeMutation = useDeleteCode();

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this code record?')) {
            await deleteCodeMutation.mutateAsync(id);
            navigate('/code/history');
        }
    };

    if (isLoading) return <Loader fullScreen text="Loading code details..." />;
    if (error) return <div className="text-red-500">Error: {error.message}</div>;

    const codeData = data?.data;

    if (!codeData) {
        return <div className="text-center py-12">Code record not found</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                    Code Details
                                </h1>
                                <div className="flex items-center gap-3 mt-2">
                                    <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 rounded-full text-xs font-medium">
                                        {codeData.language.toUpperCase()}
                                    </span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">
                                        {format(new Date(codeData.createdAt), 'MMMM d, yyyy h:mm a')}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => navigate('/code/editor')}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                    disabled={deleteCodeMutation.isPending}
                                >
                                    {deleteCodeMutation.isPending ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <h3 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Code:</h3>
                        <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg overflow-auto max-h-96 font-mono text-sm">
                            {codeData.code}
                        </pre>

                        {codeData.output && (
                            <>
                                <h3 className="font-medium text-gray-700 dark:text-gray-300 mt-4 mb-2">Output:</h3>
                                <pre className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg overflow-auto max-h-48 font-mono text-sm text-green-700 dark:text-green-300">
                                    {codeData.output}
                                </pre>
                            </>
                        )}

                        {codeData.error && (
                            <>
                                <h3 className="font-medium text-gray-700 dark:text-gray-300 mt-4 mb-2">Error:</h3>
                                <pre className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg overflow-auto max-h-48 font-mono text-sm text-red-600 dark:text-red-400">
                                    {codeData.error}
                                </pre>
                            </>
                        )}

                        {codeData.executionTime && (
                            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                <span className="text-sm text-gray-600 dark:text-gray-300">
                                    ⚡ Execution Time: <strong>{codeData.executionTime}ms</strong>
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodeDetail;