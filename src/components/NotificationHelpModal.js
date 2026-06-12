import React from 'react';

const NotificationHelpModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-black rounded-2xl shadow-lg p-6 max-w-md w-full">
        <p className="text-sm mb-4">
          You've previously blocked notifications. To enable them again:
        </p>
        <ul className="list-disc list-inside text-sm mb-4 space-y-1 text-left">
          <li>Open your browser settings.</li>
          <li>Go to Site Settings or Notifications.</li>
          <li>Find this website and allow notifications.</li>
          <li>Refresh the page afterward.</li>
        </ul>
        <div className="flex justify-end">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={onClose}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationHelpModal;
