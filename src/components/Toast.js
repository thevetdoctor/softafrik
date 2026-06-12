import { useState, useEffect, useCallback } from 'react';

const toastStyles = {
  container: {
    position: 'fixed',
    top: '1rem',
    right: '1rem',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  toast: {
    padding: '0.75rem 1.25rem',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '0.9rem',
    maxWidth: '360px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    animation: 'slideIn 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  success: { backgroundColor: '#10b981' },
  error: { backgroundColor: '#ef4444' },
  info: { backgroundColor: '#3b82f6' },
};

export default function Toast() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((e) => {
    const { message, type } = e.detail;
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  useEffect(() => {
    window.addEventListener('app-toast', addToast);
    return () => window.removeEventListener('app-toast', addToast);
  }, [addToast]);

  if (toasts.length === 0) return null;

  return (
    <div style={toastStyles.container} role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          style={{ ...toastStyles.toast, ...(toastStyles[toast.type] || toastStyles.info) }}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
