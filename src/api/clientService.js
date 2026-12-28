import api from "./axios";

// Fetch clients from Laravel
export const getClients = async (params = {}) => {
    const response = await api.get("/clients", {
        params: params,
    });

    return response.data;
};