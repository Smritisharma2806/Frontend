
import api from "./axios";

// Fetch all projects
export const getProjects = async (params = {}) => {
    const response = await api.get("/client-projects", {
        params: params,
    });

    return response.data;
};

// Create a project
export const createProject = async (projectData) => {
    const response = await api.post("/client-projects", projectData);
    return response.data;
};

// Fetch one project
export const getProject = async (id) => {
    const response = await api.get(`/client-projects/${id}`);
    return response.data;
};

// Update a project
export const updateProject = async (id, projectData) => {
    const response = await api.put(`/client-projects/${id}`, projectData);
    return response.data;
};

// Delete a project
export const deleteProject = async (id) => {
    const response = await api.delete(`/client-projects/${id}`);
    return response.data;
};
