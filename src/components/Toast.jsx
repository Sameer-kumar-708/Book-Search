import { useToast } from "../context/ToastContext";

const variantStyles = {
  success: "bg-emerald-500/90 text-white",
  error: "bg-red-500/90 text-white",
  info: "bg-slate-700/90 text-white",
};

export const Toast = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-4 right-4 z-100 flex flex-col gap-2 max-w-sm">
      {toasts.map(({ id, message, variant = "info" }) => (
        <div
          key={id}
          className={`px-4 py-3 rounded-lg shadow-lg animate-fade-in ${variantStyles[variant]}`}
          role="alert"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium">{message}</span>
            <button
              onClick={() => removeToast(id)}
              className="p-1 rounded hover:bg-white/20 transition-colors"
              aria-label="Dismiss"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
