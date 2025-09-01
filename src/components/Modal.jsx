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
      <div className="fixed inset-0 z-0 bg-black bg-opacity-40" onClick={onClose} />
      {/* Modal content, higher z-index */}
      <div className="relative z-10 flex h-[42rem] w-full  max-w-6xl  flex-col rounded-lg bg-white p-6 shadow-lg">
        <button
          className="absolute right-2 top-2 text-xl font-bold text-gray-500 hover:text-gray-700"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        {title && <h3 className="mb-4 text-xl font-semibold">{title}</h3>}
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
