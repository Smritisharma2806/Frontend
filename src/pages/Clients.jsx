import { useEffect, useState } from "react";
import { getClients } from "../api/clientService";
import "./Clients.css";

function Clients() {
    const [clients, setClients] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchClients = async (searchValue = "") => {
        try {
            setLoading(true);
            setError("");

            const response = await getClients({
                search: searchValue,
                per_page: 10,
                page: 1,
            });

            const clientData = response.data;

            const clientList = Array.isArray(clientData)
                ? clientData
                : clientData?.data || [];

            setClients(clientList);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch clients."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClients();
    }, []);

    const handleSearch = (event) => {
        event.preventDefault();
        fetchClients(search);
    };

    return (
        <div className="clients-page">

            {/* Page Header */}
            <div className="clients-header">
                <div>
                    <h1>Clients</h1>
                    <p>Manage and organize your clients</p>
                </div>

                <div className="clients-count">
                    {clients.length} clients displayed
                </div>
            </div>

            {/* Search Toolbar */}
            <div className="clients-toolbar">

                <form
                    className="clients-search-form"
                    onSubmit={handleSearch}
                >
                    <span className="search-icon">⌕</span>

                    <input
                        type="text"
                        placeholder="Search clients..."
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                    />

                    <button type="submit">
                        Search
                    </button>
                </form>

                <button
                    className="refresh-button"
                    type="button"
                    onClick={() => {
                        setSearch("");
                        fetchClients("");
                    }}
                >
                    ↻ Refresh
                </button>

            </div>

            {/* Client Table */}
            <div className="clients-table-container">

                {loading && (
                    <p className="clients-message">
                        Loading clients...
                    </p>
                )}

                {error && (
                    <p className="clients-error">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <>
                        {clients.length === 0 ? (
                            <div className="clients-message">
                                No clients found.
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="clients-table">

                                    <thead>
                                        <tr>
                                            <th>ORGANIZATION</th>
                                            <th>CLIENT NAME</th>
                                            <th>EMAIL</th>
                                            <th>PHONE</th>
                                            <th>ADDRESS</th>
                                            <th>STATUS</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {clients.map((client) => (
                                            <tr key={client.id}>
                                                <td>
                                                    {client.organization?.name ||
                                                        client.organization_name ||
                                                        `Organization #${client.organization_id}`}
                                                </td>

                                                <td className="client-name">
                                                    {client.name}
                                                </td>

                                                <td>
                                                    {client.email || "—"}
                                                </td>

                                                <td>
                                                    {client.phone || "—"}
                                                </td>

                                                <td>
                                                    {client.address || "—"}
                                                </td>

                                                <td>
                                                    <span
                                                        className={
                                                            client.status
                                                                ? "status-badge active"
                                                                : "status-badge inactive"
                                                        }
                                                    >
                                                        {client.status
                                                            ? "Active"
                                                            : "Inactive"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            </div>
                        )}
                    </>
                )}

            </div>

            {/* Table Footer */}
            {!loading && !error && (
                <div className="clients-footer">
                    <span>
                        Showing {clients.length} records
                    </span>
                </div>
            )}

        </div>
    );
}

export default Clients;