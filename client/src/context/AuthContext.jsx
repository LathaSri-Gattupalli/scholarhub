import {
  createContext,
  useState,
  useEffect,
} from "react";

import {
  loginUser,
  registerUser,
  getCurrentUser,
} from "../services/authServices";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [loading, setLoading] = useState(true);


  // ==========================================
  // RESTORE LOGIN AFTER REFRESH
  // ==========================================

  useEffect(() => {

    const restoreUser = async () => {

      const savedToken = localStorage.getItem("token");

      console.log(
        "Restoring authentication..."
      );

      console.log(
        "Saved token:",
        savedToken
      );


      // No token
      if (!savedToken) {

        setUser(null);
        setToken(null);
        setLoading(false);

        return;
      }


      try {

        const response =
          await getCurrentUser(savedToken);

        console.log(
          "Current user response:",
          response
        );


        if (
          response &&
          response.user
        ) {

          setUser(response.user);

          setToken(savedToken);

        } else {

          // Invalid response
          localStorage.removeItem("token");

          setUser(null);
          setToken(null);
        }

      } catch (error) {

        console.error(
          "Failed to restore user:",
          error
        );

        // Token is invalid/expired
        localStorage.removeItem("token");

        setUser(null);
        setToken(null);

      } finally {

        setLoading(false);

      }

    };


    restoreUser();

  }, []);


  // ==========================================
  // LOGIN
  // ==========================================

  const login = async (data) => {

    console.log(
      "LOGIN FUNCTION CALLED"
    );

    const response =
      await loginUser(data);

    console.log(
      "Login response:",
      response
    );


    localStorage.setItem(
      "token",
      response.token
    );


    setToken(
      response.token
    );


    setUser(
      response.user
    );


    return response;

  };


  // ==========================================
  // REGISTER
  // ==========================================

  const register = async (data) => {

    console.log(
      "REGISTER FUNCTION CALLED"
    );

    const response =
      await registerUser(data);

    console.log(
      "Register response:",
      response
    );


    localStorage.setItem(
      "token",
      response.token
    );


    setToken(
      response.token
    );


    setUser(
      response.user
    );


    return response;

  };


  // ==========================================
  // UPDATE USER
  // ==========================================

  const updateUserProfile = (
    updatedUser
  ) => {

    setUser(updatedUser);

  };


  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    setUser(null);

    setToken(null);

  };


  return (

    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        updateUserProfile,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

};


export {
  AuthContext
};

export default AuthProvider;