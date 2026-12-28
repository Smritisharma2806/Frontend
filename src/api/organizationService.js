
import api from "./axios";

// Get all organizations of the logged-in user
export const getOrganizations = async () => {
    const response = await api.get("/organizations");

    return response.data;
};

// Create a new organization
export const createOrganization = async (organizationData) => {
    const response = await api.post(
        "/organizations",
        organizationData
    );

    return response.data;
};
