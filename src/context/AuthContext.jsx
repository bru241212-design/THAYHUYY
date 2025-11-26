import React from "react";

// Minimal auth context to satisfy imports. Replace with a provider
// that stores user state and implements login/logout for full behavior.
const AuthContext = React.createContext({
  user: null,
  login: () => {},
  logout: () => {},
});

export default AuthContext;
