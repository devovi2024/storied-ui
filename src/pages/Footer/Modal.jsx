import { FiX } from 'react-icons/fi';

export const Modal = ({ isOpen, onClose, title, icon: Icon, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto shadow-2xl">
        <button
          onClick={onClose}
          className="sticky top-4 float-right mr-4 mt-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
        >
          <FiX className="w-5 h-5 text-gray-600" />
        </button>
        
        <div className="px-8 pb-8 pt-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Icon className="w-6 h-6 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};