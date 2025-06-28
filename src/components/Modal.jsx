import React, { useEffect } from 'react';

const Modal = ({ open, onClose, title, children }) => {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop first, lower z-index */}
      <div className="fixed inset-0 bg-black bg-opacity-40 z-0" onClick={onClose} />
      {/* Modal content, higher z-index */}
      <div className="bg-white rounded-lg shadow-lg w-full max-w-6xl  h-[42rem]  p-6 relative flex flex-col z-10">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl font-bold"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        {title && <h3 className="text-xl font-semibold mb-4">{title}</h3>}
        <div className="flex-1 min-h-0 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
