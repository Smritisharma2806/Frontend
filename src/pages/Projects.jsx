
import { useEffect, useState } from "react";
import { getProjects } from "../api/projectService";
import "./Projects.css";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({});

    const fetchProjects = async (searchValue = "", pageNumber = 1) => {
        try {
            setLoading(true);
            setError("");

            const response = await getProjects({
                search: searchValue,
                page: pageNumber,
            });

            // Laravel Resource Collection response
            setProjects(response.data || []);

            setPagination(response.meta || {});
            setPage(pageNumber);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch projects."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects("", 1);
    }, []);

    const handleSearch = (event) => {
        event.preventDefault();
        fetchProjects(search, 1);
    };

    const handleRefresh = () => {
        setSearch("");
        fetchProjects("", 1);
    };

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString();
    };

    const formatBudget = (budget) => {
        if (budget === null || budget === undefined) return "-";

        return Number(budget).toLocaleString();
    };

    const getStatusClass = (status) => {
        return String(status).toLowerCase().replace(/\s+/g, "-");
    };

    return (
        <div className="projects-page">

            <div className="projects-header">
                <div>
                    <h1>Projects</h1>
                    <p>Manage and track your client projects.</p>
                </div>

                <button className="add-project-btn">
                    + Add Project
                </button>
            </div>

            <div className="projects-toolbar">

                <form onSubmit={handleSearch} className="projects-search">
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    <button type="submit">Search</button>
                </form>

                <button
                    className="refresh-projects-btn"
                    onClick={handleRefresh}
                >
                    Refresh
                </button>

            </div>

            {error && <div className="projects-error">{error}</div>}

            <div className="projects-table-container">

                {loading ? (
                    <p className="projects-message">Loading projects...</p>
                ) : projects.length === 0 ? (
                    <p className="projects-message">No projects found.</p>
                ) : (

                    <table className="projects-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Project Name</th>
                                <th>Client</th>
                                <th>Status</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Budget</th>
                            </tr>
                        </thead>

                        <tbody>
                            {projects.map((project) => (
                                <tr key={project.id}>
                                    <td>{project.id}</td>

                                    <td>
                                        <strong>{project.name}</strong>
                                    </td>

                                    <td>
                                        {project.client?.name ||
                                            `Client #${project.client_id}`}
                                    </td>

                                    <td>
                                        <span className={`project-status ${getStatusClass(project.status)}`}>
                                            {project.status}
                                        </span>
                                    </td>

                                    <td>{formatDate(project.start_date)}</td>

                                    <td>{formatDate(project.end_date)}</td>

                                    <td>{formatBudget(project.budget)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                )}

            </div>

            {!loading && pagination.last_page > 1 && (
                <div className="projects-pagination">

                    <button
                        disabled={page <= 1}
                        onClick={() => fetchProjects(search, page - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {pagination.current_page} of {pagination.last_page}
                    </span>

                    <button
                        disabled={page >= pagination.last_page}
                        onClick={() => fetchProjects(search, page + 1)}
                    >
                        Next
                    </button>

                </div>
            )}

        </div>
    );
}

export default Projects;
