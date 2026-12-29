
import { createContext, useContext, useState } from "react";
import { loginUser , logoutUser, registerUser } from "../api/authService";

// Create authentication context
const AuthContext = createContext();

// Create provider
export function AuthProvider({ children }) {

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    // Handle user login
   const login = async (credentials) => {
    const response = await loginUser(credentials);

    setToken(response.token);

    return response;
};

    // Handle user registration
    const register = async (userData) => {
        const response = await registerUser(userData);

        // Update React authentication state
        setToken(response.token);

        return response;
    };

    // Handle logout
    const logout = async () => {
        try {
            await logoutUser();
        } finally {
            setToken(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                isAuthenticated: Boolean(token),
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook to access authentication
export function useAuth() {
    return useContext(AuthContext);
}

