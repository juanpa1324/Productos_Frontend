import { useState, useEffect } from "react";
import {
  registerRequest,
  loginRequest,
  verifyTokenRequest,
  logoutRequest,
} from "../api/auth";
import { toast } from "react-toastify";
import { errorMessages } from "../api/errorMessages";
import { AuthContext } from "./UseAuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const signUp = async (user) => {
    try {
      const res = await registerRequest(user);
      setUser(res.data);
      setIsAuthenticated(true);
      setIsLoading(false);
      setIsAdmin(false);
    } catch (error) {
      //Si existe error al registrar el usuario
      setErrors(errorMessages(error));
    }
  }; //Fin de signup

  const signIn = async (user) => {
    try {
      const res = await loginRequest(user);
      setUser(res.data);
      setIsAuthenticated(true);
      setIsLoading(false);
      setIsAdmin(res.data.isAdmin);
    } catch (error) {
      setErrors(errorMessages(error));
    }
  }; //Fin de signIn

  //Borra los errores pasados 5 segundos
  useEffect(() => {
    if (errors.length > 0) {
      const timer = setTimeout(() => {
        setErrors([]);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [errors]); //Fin de useEffect

  //UseEffect para verificar la sesión del usuario
  useEffect(() => {
    let active = true;
    async function checkLogin() {
      try {
        //El navegador automáticamente envía la cookie con HttpOnly
        const res = await verifyTokenRequest();
        if (!active) return;
        setIsAuthenticated(true); //El usuario está autenticado
        setUser(res.data);
        setIsAdmin(res.data.isAdmin);
      } catch {
        if (!active) return;
        //El backend retorna un error 401: no hay cookie, o el token expiró
        setIsAuthenticated(false);
        setUser(null);
        setIsAdmin(false);
      } finally {
        if (active) setIsLoading(false);
      }
    } //Fin de checkLogin
    checkLogin();
    return () => { active = false; };
  }, []); //Fin de useEffect para checkLogin

  const logOut = async () => {
    try {
      await logoutRequest();
    } catch (error) {
      toast.error(errorMessages(error).join(" "));
      return;
    }
    setIsAuthenticated(false);
    setUser(null);
    setIsAdmin(false);
    setIsLoading(false);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        signUp,
        user,
        isAuthenticated,
        errors,
        signIn,
        isLoading,
        isAdmin,
        logOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
