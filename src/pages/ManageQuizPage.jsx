import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuiz, useQuizQuestions, useCreateQuestion, useDeleteQuestion, useUpdateQuestion, useDeleteQuiz } from '../hooks/useQuiz';
import { Trash2, Edit, Plus, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

const ManageQuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: quizData, isLoading: quizLoading } = useQuiz(id);
  const { data: questionsData, isLoading: questionsLoading, refetch } = useQuizQuestions(id);
  const createQuestion = useCreateQuestion();
  const deleteQuestion = useDeleteQuestion();
  const updateQuestion = useUpdateQuestion();
  const deleteQuiz = useDeleteQuiz();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    question: '',
    options: ['', ''],
    correctAnswer: '',
    marks: 1,
    explanation: '',
  });

  const quiz = quizData?.data;
  const questions = questionsData?.data || [];

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    const data = {
      quizId: id,
      ...formData,
      options: formData.options.filter(opt => opt.trim() !== ''),
    };
    
    createQuestion.mutate(data, {
      onSuccess: () => {
        setShowAddForm(false);
        setFormData({ question: '', options: ['', ''], correctAnswer: '', marks: 1, explanation: '' });
        refetch();
      },
    });
  };

  const handleUpdateQuestion = async (e) => {
    e.preventDefault();
    const data = {
      question: formData.question,
      options: formData.options.filter(opt => opt.trim() !== ''),
      correctAnswer: formData.correctAnswer,
      marks: formData.marks,
      explanation: formData.explanation,
    };
    
    updateQuestion.mutate(
      { id: editingQuestion._id, data },
      {
        onSuccess: () => {
          setEditingQuestion(null);
          setFormData({ question: '', options: ['', ''], correctAnswer: '', marks: 1, explanation: '' });
          refetch();
        },
      }
    );
  };

  const handleDeleteQuestion = (questionId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      deleteQuestion.mutate(questionId, {
        onSuccess: () => refetch(),
      });
    }
  };

  const handleDeleteQuiz = () => {
    if (window.confirm('Are you sure you want to delete this quiz?')) {
      deleteQuiz.mutate(id, {
        onSuccess: () => navigate('/quizzes'),
      });
    }
  };

  const handleEditClick = (question) => {
    setEditingQuestion(question);
    setFormData({
      question: question.question,
      options: [...question.options],
      correctAnswer: question.correctAnswer,
      marks: question.marks || 1,
      explanation: question.explanation || '',
    });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const addOption = () => {
    setFormData({ ...formData, options: [...formData.options, ''] });
  };

  const removeOption = (index) => {
    const newOptions = formData.options.filter((_, i) => i !== index);
    setFormData({ ...formData, options: newOptions });
  };

  if (quizLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!quiz) {
    return <div className="min-h-screen flex items-center justify-center">Quiz not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{quiz.title}</h1>
          <p className="text-gray-600">{quiz.description}</p>
          <div className="flex gap-4 mt-2 text-sm text-gray-500">
            <span>Difficulty: {quiz.difficulty}</span>
            <span>Category: {quiz.category}</span>
            <span>Status: {quiz.status}</span>
            <span>Questions: {questions.length}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Add Question
          </button>
          <button
            onClick={handleDeleteQuiz}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
          >
            <Trash2 className="w-4 h-4" />
            Delete Quiz
          </button>
        </div>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Question</h2>
          <form onSubmit={handleAddQuestion}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
              <input
                type="text"
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
              {formData.options.map((option, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    required
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {formData.options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addOption}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                + Add Option
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
              <select
                value={formData.correctAnswer}
                onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select correct answer</option>
                {formData.options.filter(opt => opt.trim() !== '').map((option, index) => (
                  <option key={index} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Marks</label>
              <input
                type="number"
                value={formData.marks}
                onChange={(e) => setFormData({ ...formData, marks: parseInt(e.target.value) })}
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Explanation (Optional)</label>
              <textarea
                value={formData.explanation}
                onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={createQuestion.isPending}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {createQuestion.isPending ? 'Saving...' : 'Save Question'}
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {questionsLoading ? (
        <div className="text-center py-8">Loading questions...</div>
      ) : (
        <div className="space-y-4">
          {questions.map((question, index) => (
            <div key={question._id} className="bg-white rounded-lg shadow-md p-6">
              {editingQuestion?._id === question._id ? (
                <form onSubmit={handleUpdateQuestion}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
                    <input
                      type="text"
                      value={formData.question}
                      onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                    {formData.options.map((option, idx) => (
                      <div key={idx} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) => handleOptionChange(idx, e.target.value)}
                          placeholder={`Option ${idx + 1}`}
                          required
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {formData.options.length > 2 && (
                          <button
                            type="button"
                            onClick={() => removeOption(idx)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addOption}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      + Add Option
                    </button>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
                    <select
                      value={formData.correctAnswer}
                      onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select correct answer</option>
                      {formData.options.filter(opt => opt.trim() !== '').map((option, idx) => (
                        <option key={idx} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Marks</label>
                    <input
                      type="number"
                      value={formData.marks}
                      onChange={(e) => setFormData({ ...formData, marks: parseInt(e.target.value) })}
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={updateQuestion.isPending}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                      {updateQuestion.isPending ? 'Updating...' : 'Update Question'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingQuestion(null);
                        setFormData({ question: '', options: ['', ''], correctAnswer: '', marks: 1, explanation: '' });
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-gray-500">Q{index + 1}.</span>
                        <h3 className="text-lg font-medium text-gray-900">{question.question}</h3>
                        <span className="text-sm text-gray-500">({question.marks || 1} marks)</span>
                      </div>
                      <div className="space-y-1 ml-6">
                        {question.options.map((option, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${option === question.correctAnswer ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <span className={`text-sm ${option === question.correctAnswer ? 'text-green-700 font-medium' : 'text-gray-600'}`}>
                              {option}
                              {option === question.correctAnswer && ' ✓'}
                            </span>
                          </div>
                        ))}
                      </div>
                      {question.explanation && (
                        <p className="mt-2 text-sm text-gray-500 ml-6">💡 {question.explanation}</p>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEditClick(question)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteQuestion(question._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}

          {questions.length === 0 && (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <p className="text-gray-500">No questions added yet.</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="mt-4 text-blue-600 hover:text-blue-800"
              >
                + Add your first question
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageQuizPage;