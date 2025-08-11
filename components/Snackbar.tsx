import * as React from 'react';

interface SnackbarProps {
  message: string;
  isVisible: boolean;
}

const Snackbar: React.FC<SnackbarProps> = ({ message, isVisible }) => {
  return (
    <div
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-gray-900 text-white rounded-md shadow-lg transition-all duration-300 ease-in-out ${
        isVisible ? 'transform translate-y-0 opacity-100' : 'transform translate-y-10 opacity-0'
      }`}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
      role="alert"
      aria-live="assertive"
    >
      {message}
    </div>
  );
};

export default Snackbar;