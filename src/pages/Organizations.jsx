import { useEffect, useState } from "react";
import { getOrganizations } from "../api/organizationService";
import "./Organizations.css";

function Organizations() {
    const [organizations, setOrganizations] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrganizations = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getOrganizations();

            const organizationData = response.data;

            const organizationList = Array.isArray(organizationData)
                ? organizationData
                : organizationData?.data || [];

            setOrganizations(organizationList);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch organizations."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrganizations();
    }, []);

    // Search organizations on the frontend
    const filteredOrganizations = organizations.filter((organization) => {
        const searchValue = search.toLowerCase();

        return (
            organization.name?.toLowerCase().includes(searchValue) ||
            organization.slug?.toLowerCase().includes(searchValue) ||
            organization.email?.toLowerCase().includes(searchValue) ||
            organization.phone?.toLowerCase().includes(searchValue)
        );
    });

    const getStatus = (status) => {
        if (status === true || status === 1 || status === "active") {
            return "Active";
        }

        return "Inactive";
    };

    return (
        <div className="organizations-page">

            {/* Page Header */}
            <div className="organizations-header">
                <div>
                    <h1>Organizations</h1>
                    <p>Manage and organize your organizations</p>
                </div>

                <div className="organizations-count">
                    {organizations.length} organizations
                </div>
            </div>

            {/* Search Toolbar */}
            <div className="organizations-toolbar">

                <form
                    className="organizations-search-form"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <span className="search-icon">⌕</span>

                    <input
                        type="text"
                        placeholder="Search organizations..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </form>

                <button
                    className="organizations-refresh-button"
                    type="button"
                    onClick={() => {
                        setSearch("");
                        fetchOrganizations();
                    }}
                >
                    ↻ Refresh
                </button>

            </div>

            {/* Organizations Table */}
            <div className="organizations-table-container">

                {loading && (
                    <p className="organizations-message">
                        Loading organizations...
                    </p>
                )}

                {error && (
                    <p className="organizations-error">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <>
                        {filteredOrganizations.length === 0 ? (
                            <div className="organizations-message">
                                No organizations found.
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="organizations-table">

                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>ORGANIZATION NAME</th>
                                            <th>SLUG</th>
                                            <th>EMAIL</th>
                                            <th>PHONE</th>
                                            <th>ADDRESS</th>
                                            <th>STATUS</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredOrganizations.map((organization) => {
                                            const status = getStatus(
                                                organization.status
                                            );

                                            return (
                                                <tr key={organization.id}>
                                                    <td>{organization.id}</td>

                                                    <td className="organization-name">
                                                        {organization.name}
                                                    </td>

                                                    <td>
                                                        {organization.slug}
                                                    </td>

                                                    <td>
                                                        {organization.email || "—"}
                                                    </td>

                                                    <td>
                                                        {organization.phone || "—"}
                                                    </td>

                                                    <td>
                                                        {organization.address || "—"}
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={
                                                                status === "Active"
                                                                    ? "organization-status active"
                                                                    : "organization-status inactive"
                                                            }
                                                        >
                                                            {status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>

                                </table>
                            </div>
                        )}
                    </>
                )}

            </div>

            {/* Footer */}
            {!loading && !error && (
                <div className="organizations-footer">
                    Showing {filteredOrganizations.length} of{" "}
                    {organizations.length} organizations
                </div>
            )}

        </div>
    );
}

export default Organizations;