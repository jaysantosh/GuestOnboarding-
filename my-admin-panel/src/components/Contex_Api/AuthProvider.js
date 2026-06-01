import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole") || "");
  const [mainAdmin,setMainAdmin]=useState(localStorage.getItem("mainAdmin")==="true")
  const [guestAdmin,setGuestAdmin]=useState(localStorage.getItem("guestAdmin")==="true")
  

  useEffect(() => {
    localStorage.setItem("isAuthenticated", isAuthenticated ? "true" : "false");
    localStorage.setItem("mainAdmin",mainAdmin? "true":"false")
    localStorage.setItem("guestAdmin",guestAdmin? "true":"false")
  }, [isAuthenticated, userRole,mainAdmin,guestAdmin]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, userRole, setUserRole,mainAdmin,setMainAdmin,guestAdmin,setGuestAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
