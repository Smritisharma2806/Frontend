
import { createContext, useContext, useState } from "react";
import { logoutUser, registerUser } from "../api/authService";

// Create authentication context
const AuthContext = createContext();

// Create provider
export function AuthProvider({ children }) {

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    // Update authentication after login
    const login = () => {
        const savedToken = localStorage.getItem("token");
        setToken(savedToken);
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

