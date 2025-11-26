import React from "react";

// Minimal ToastContext to satisfy imports. Replace with a provider
// that shows UI notifications for full behavior.
const ToastContext = React.createContext({
  showToast: (msg) => {},
});

export default ToastContext;
