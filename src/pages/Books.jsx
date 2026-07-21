import React, { useState, useMemo, useEffect } from 'react';

const Books = () => {
    // ============================================================
    // 1. MOCK DATA (simulating backend response)
    // ============================================================
    const allBooks = [
        // ----- FREE BOOKS -----
        {
            id: 1,
            title: "The Art of Coding",
            description: "Master the art of writing clean, efficient code with practical examples.",
            category: "Technology",
            price: 0,
            isFree: true,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "📘",
        },
        {
            id: 2,
            title: "Mindful Living",
            description: "A guide to living in the present moment and finding inner peace.",
            category: "Self-Help",
            price: 0,
            isFree: true,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🧘",
        },
        {
            id: 3,
            title: "History of the World",
            description: "A journey through the major events that shaped human civilization.",
            category: "History",
            price: 0,
            isFree: true,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🌍",
        },
        {
            id: 4,
            title: "Cooking 101",
            description: "Essential cooking techniques and recipes for beginners.",
            category: "Cooking",
            price: 0,
            isFree: true,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🍳",
        },
        {
            id: 5,
            title: "Python for Everyone",
            description: "Learn Python programming from scratch with hands-on projects.",
            category: "Technology",
            price: 0,
            isFree: true,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🐍",
        },

        // ----- PAID / PREMIUM BOOKS -----
        {
            id: 6,
            title: "The Future of AI",
            description: "An in-depth look at artificial intelligence and its impact on society.",
            category: "Technology",
            price: 49.99,
            isFree: false,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🤖",
        },
        {
            id: 7,
            title: "Financial Freedom",
            description: "Achieve financial independence through smart investing and wealth building.",
            category: "Finance",
            price: 39.99,
            isFree: false,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "💰",
        },
        {
            id: 8,
            title: "The Art of Photography",
            description: "Capture stunning images with professional photography techniques.",
            category: "Art",
            price: 29.99,
            isFree: false,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "📷",
        },
        {
            id: 9,
            title: "Space Exploration",
            description: "A journey through the cosmos and humanity's quest to explore space.",
            category: "Science",
            price: 59.99,
            isFree: false,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🚀",
        },
        {
            id: 10,
            title: "Psychology of Success",
            description: "Understand the mindset and habits of highly successful people.",
            category: "Self-Help",
            price: 34.99,
            isFree: false,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🧠",
        },
        {
            id: 11,
            title: "Modern Architecture",
            description: "Explore the principles and masterpieces of modern architecture.",
            category: "Art",
            price: 44.99,
            isFree: false,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "🏛️",
        },
        {
            id: 12,
            title: "Digital Marketing 2026",
            description: "Master the latest digital marketing strategies for the modern age.",
            category: "Business",
            price: 49.99,
            isFree: false,
            fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            emoji: "📱",
        },
    ];

    // ============================================================
    // 2. STATE
    // ============================================================
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [priceFilter, setPriceFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [booksPerPage] = useState(8);

    const [selectedBook, setSelectedBook] = useState(null);
    const [showReader, setShowReader] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState("success");

    // ============================================================
    // 3. DERIVED DATA (Filtering + Pagination)
    // ============================================================
    const categories = useMemo(() => {
        const cats = allBooks.map((book) => book.category);
        return ["All", ...new Set(cats)];
    }, []);

    const filteredBooks = useMemo(() => {
        return allBooks.filter((book) => {
            const matchesSearch =
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.description.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory =
                categoryFilter === "All" || book.category === categoryFilter;

            const matchesPrice =
                priceFilter === "All" ||
                (priceFilter === "Free" && book.isFree) ||
                (priceFilter === "Paid" && !book.isFree);

            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [searchTerm, categoryFilter, priceFilter]);

    const indexOfLastBook = currentPage * booksPerPage;
    const indexOfFirstBook = indexOfLastBook - booksPerPage;
    const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, categoryFilter, priceFilter]);

    // ============================================================
    // 4. HANDLERS
    // ============================================================
    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleOpenReader = (book) => {
        setSelectedBook(book);
        setShowReader(true);
        setShowPaymentModal(false);
        setPaymentSuccess(false);
    };

    const handleCloseReader = () => {
        setShowReader(false);
        setSelectedBook(null);
        setPaymentSuccess(false);
    };

    const handleReadOnline = (book) => {
        if (book.isFree) {
            handleOpenReader(book);
        } else {
            setSelectedBook(book);
            setShowPaymentModal(true);
        }
    };

    const handlePayment = () => {
        setToastMessage(`💳 Payment successful! You now have access to "${selectedBook?.title}"`);
        setToastType("success");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        setPaymentSuccess(true);
        setShowPaymentModal(false);
        handleOpenReader(selectedBook);
    };

    const handleDownload = (book) => {
        setToastMessage(`📥 Downloading "${book.title}"...`);
        setToastType("success");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        // window.open(book.fileUrl, '_blank');
    };

    const renderPagination = () => {
        const pages = [];
        const maxVisible = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        let endPage = Math.min(totalPages, startPage + maxVisible - 1);

        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }

        if (startPage > 1) {
            pages.push(
                <button key="first" onClick={() => handlePageChange(1)} className="px-3 py-1 border rounded hover:bg-gray-200">
                    ⟪
                </button>
            );
        }
        if (currentPage > 1) {
            pages.push(
                <button key="prev" onClick={() => handlePageChange(currentPage - 1)} className="px-3 py-1 border rounded hover:bg-gray-200">
                    ⟨
                </button>
            );
        }
        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => handlePageChange(i)}
                    className={`px-3 py-1 border rounded ${i === currentPage ? "bg-blue-600 text-white" : "hover:bg-gray-200"}`}
                >
                    {i}
                </button>
            );
        }
        if (currentPage < totalPages) {
            pages.push(
                <button key="next" onClick={() => handlePageChange(currentPage + 1)} className="px-3 py-1 border rounded hover:bg-gray-200">
                    ⟩
                </button>
            );
        }
        if (endPage < totalPages) {
            pages.push(
                <button key="last" onClick={() => handlePageChange(totalPages)} className="px-3 py-1 border rounded hover:bg-gray-200">
                    ⟫
                </button>
            );
        }
        return pages;
    };

    // ============================================================
    // 5. MAIN RENDER
    // ============================================================
    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
            {/* --- HEADER --- */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                            📚 Book Library <span className="text-sm font-normal text-gray-500 ml-2">— {filteredBooks.length} books</span>
                        </h1>
                        <p className="text-gray-600 mt-1">Discover, read, and download your next favorite book 📖</p>
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                        <span className="text-2xl">🏷️</span>
                        <span className="text-sm text-gray-600">
                            {allBooks.filter(b => b.isFree).length} Free · {allBooks.filter(b => !b.isFree).length} Premium
                        </span>
                    </div>
                </div>
            </div>

            {/* --- SEARCH & FILTERS --- */}
            <div className="max-w-7xl mx-auto mb-6">
                <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <div className="relative flex-1 w-full">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                        <input
                            type="text"
                            placeholder="Search by title or description..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        />
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <span className="text-gray-500 text-sm">📂</span>
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <span className="text-gray-500 text-sm">💲</span>
                        <select
                            value={priceFilter}
                            onChange={(e) => setPriceFilter(e.target.value)}
                            className="py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                        >
                            <option value="All">All Prices</option>
                            <option value="Free">Free 🎁</option>
                            <option value="Paid">Premium 💎</option>
                        </select>
                    </div>

                    <button
                        onClick={() => { setSearchTerm("");
                            setCategoryFilter("All");
                            setPriceFilter("All"); }}
                        className="text-sm text-blue-600 hover:text-blue-800 underline whitespace-nowrap"
                    >
                        Clear all ✕
                    </button>
                </div>
            </div>

            {/* --- BOOK LIST (FLEX COLUMN) --- */}
            <div className="max-w-7xl mx-auto">
                {currentBooks.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
                        <div className="text-6xl mb-4">📭</div>
                        <h2 className="text-2xl font-semibold text-gray-700">No books found</h2>
                        <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <>
                        <div className="flex flex-col gap-4">
                            {currentBooks.map((book) => (
                                <div
                                    key={book.id}
                                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                                >
                                    {/* Left: Emoji / Image */}
                                    <div className="relative flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center text-5xl sm:text-6xl">
                                        {book.emoji}
                                        {book.isFree ? (
                                            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                                                FREE
                                            </span>
                                        ) : (
                                            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                                                ${book.price}
                                            </span>
                                        )}
                                    </div>

                                    {/* Right: Details */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-800 truncate">{book.title}</h3>
                                                <p className="text-xs text-gray-500 mt-0.5">📂 {book.category}</p>
                                            </div>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <button
                                                    onClick={() => handleReadOnline(book)}
                                                    className={`px-4 py-1.5 text-sm rounded-lg font-medium transition ${book.isFree
                                                            ? "bg-blue-600 hover:bg-blue-700 text-white"
                                                            : "bg-amber-500 hover:bg-amber-600 text-white"
                                                        }`}
                                                >
                                                    {book.isFree ? "📖 Read Online" : "🔓 Preview & Buy"}
                                                </button>
                                                <button
                                                    onClick={() => handleDownload(book)}
                                                    className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium transition"
                                                    title="Download"
                                                >
                                                    ⬇️
                                                </button>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{book.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* --- PAGINATION --- */}
                        {totalPages > 1 && (
                            <div className="flex flex-wrap items-center justify-center gap-2 mt-8 py-4">
                                {renderPagination()}
                                <span className="text-sm text-gray-500 ml-2">
                                    Page {currentPage} of {totalPages}
                                </span>
                            </div>
                        )}

                        <div className="text-center text-sm text-gray-400 mt-4">
                            Showing {indexOfFirstBook + 1}–{Math.min(indexOfLastBook, filteredBooks.length)} of {filteredBooks.length} books
                        </div>
                    </>
                )}
            </div>

            {/* ============================================================ */}
            {/* --- READER MODAL (PDF Viewer) --- */}
            {/* ============================================================ */}
            {showReader && selectedBook && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="bg-white rounded-2xl w-full max-w-5xl h-[90vh] max-h-[800px] flex flex-col shadow-2xl overflow-hidden relative">
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50 shrink-0">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                    <span>{selectedBook.emoji}</span>
                                    {selectedBook.title}
                                    {!selectedBook.isFree && (
                                        <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                            ✅ Purchased
                                        </span>
                                    )}
                                </h2>
                                <p className="text-sm text-gray-500">{selectedBook.description}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handleDownload(selectedBook)}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition flex items-center gap-1"
                                >
                                    ⬇️ Download
                                </button>
                                <button
                                    onClick={handleCloseReader}
                                    className="p-2 hover:bg-gray-200 rounded-lg transition text-xl"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        {/* PDF iframe */}
                        <div className="flex-1 bg-gray-100 overflow-hidden">
                            <iframe
                                src={selectedBook.fileUrl}
                                title={selectedBook.title}
                                className="w-full h-full"
                                frameBorder="0"
                            />
                        </div>

                        {/* Footer */}
                        <div className="border-t border-gray-200 p-3 bg-gray-50 text-xs text-gray-400 flex justify-between shrink-0">
                            <span>📄 PDF Document</span>
                            <span>Page navigation available in PDF viewer</span>
                        </div>
                    </div>
                </div>
            )}

            {/* ============================================================ */}
            {/* --- PAYMENT MODAL --- */}
            {/* ============================================================ */}
            {showPaymentModal && selectedBook && (
                <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
                        <button
                            onClick={() => setShowPaymentModal(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
                        >
                            ✕
                        </button>
                        <div className="text-center">
                            <div className="text-6xl mb-3">💎</div>
                            <h2 className="text-2xl font-bold text-gray-800">Premium Book</h2>
                            <p className="text-gray-600 mt-1">"{selectedBook.title}"</p>
                            <div className="my-4 p-4 bg-amber-50 rounded-xl border border-amber-200">
                                <p className="text-3xl font-bold text-amber-600">${selectedBook.price}</p>
                                <p className="text-sm text-gray-500 mt-1">One-time purchase · Full access</p>
                            </div>
                            <div className="text-left text-sm text-gray-600 space-y-2 mb-4">
                                <p>✅ Read online (PDF viewer)</p>
                                <p>✅ Download the PDF</p>
                                <p>✅ Lifetime access</p>
                            </div>
                            <button
                                onClick={handlePayment}
                                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-lg transition flex items-center justify-center gap-2"
                            >
                                💳 Pay ${selectedBook.price} & Unlock
                            </button>
                            <button
                                onClick={() => setShowPaymentModal(false)}
                                className="mt-3 text-sm text-gray-400 hover:text-gray-600"
                            >
                                Maybe later
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ============================================================ */}
            {/* --- TOAST --- */}
            {/* ============================================================ */}
            {showToast && (
                <div className={`fixed bottom-6 right-6 z-70 px-6 py-4 rounded-xl shadow-lg text-white font-medium flex items-center gap-3 transition-all duration-500 ${toastType === "success" ? "bg-green-600" : "bg-red-600"}`}>
                    <span>{toastType === "success" ? "✅" : "❌"}</span>
                    {toastMessage}
                </div>
            )}

            {/* --- ANIMATION STYLES --- */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.2s ease-out;
                }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .z-60 { z-index: 60; }
                .z-70 { z-index: 70; }
            `}</style>
        </div>
    );
};

export default Books;