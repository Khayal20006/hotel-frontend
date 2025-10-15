import { useState, useCallback } from "react";

// 🔥 Hook
export const useToast = () => {
  const [toast, setToast] = useState({ message: "", type: "" });

  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  }, []);

  // Hook array qaytarır: [ToastComponent, showToast]
  const Toast = () => {
    if (!toast.message) return null;

    const bgColor =
      toast.type === "success"
        ? "bg-green-500"
        : toast.type === "error"
        ? "bg-red-500"
        : "bg-cyan-500";

    return (
      <div
        className={`fixed bottom-6 right-6 ${bgColor} text-white px-5 py-3 rounded-lg shadow-lg animate-slide-up`}
      >
        {toast.message}
      </div>
    );
  };

  return [Toast, showToast];
};
