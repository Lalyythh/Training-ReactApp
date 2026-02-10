import React, { createContext, useState } from 'react';

// Create Context
export const AppContext = createContext();

// Create Provider Component
const ContextComp = ({ children }) => {
  const [user, setUser] = useState(null);

  const loginUser = (userData) => {
    setUser(userData);
  };

  const logoutUser = () => {
    setUser(null);
  };

  return (
    <AppContext.Provider value={{ user, loginUser, logoutUser }}>
      {children}
    </AppContext.Provider>
  );
};

export default ContextComp;