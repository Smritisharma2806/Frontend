import api from "./axios";

export const getContacts = async (params = {}) => {
    const response = await api.get("/client-contacts", {
        params: params,
    });

    return response.data;
};