import api from "./axios";

export const registerUser = async (userData) => {
    const response = await api.post("/register", userData);

    localStorage.setItem("token", response.data.token);

    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await api.post("/login", credentials);

    localStorage.setItem("token", response.data.token);

    return response.data;
};

export const logoutUser = async () => {
    try {
        const response = await api.post("/logout");
        return response.data;
    } finally {
        localStorage.removeItem("token");
    }
};

