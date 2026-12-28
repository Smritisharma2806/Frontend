import { useEffect, useState } from "react";
import { getContacts } from "../api/contactService.";
import "./Contacts.css";

function Contacts() {
    const [contacts, setContacts] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });

    const fetchContacts = async (searchValue = search, pageNumber = 1) => {
        try {
            setLoading(true);
            setError("");

            const response = await getContacts({
                search: searchValue,
                page: pageNumber,
                pageSize: 10,
            });

            setContacts(response.data || []);

            setPagination(
                response.pagination || {
                    current_page: 1,
                    last_page: 1,
                    total: 0,
                }
            );

            setPage(pageNumber);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch contacts."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts("", 1);
    }, []);

    const handleSearch = (event) => {
        event.preventDefault();
        fetchContacts(search, 1);
    };

    const handleRefresh = () => {
        setSearch("");
        fetchContacts("", 1);
    };

    return (
        <div className="contacts-page">

            {/* Page Header */}
            <div className="contacts-header">
                <div>
                    <h1>Contacts</h1>
                    <p>Manage your client contacts and relationships</p>
                </div>

                <div className="contacts-count">
                    {pagination.total} contacts
                </div>
            </div>

            {/* Search Toolbar */}
            <div className="contacts-toolbar">

                <form
                    className="contacts-search-form"
                    onSubmit={handleSearch}
                >
                    <span className="search-icon">⌕</span>

                    <input
                        type="text"
                        placeholder="Search contacts..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    <button type="submit">
                        Search
                    </button>
                </form>

                <button
                    className="contacts-refresh-button"
                    type="button"
                    onClick={handleRefresh}
                >
                    ↻ Refresh
                </button>

            </div>

            {/* Contacts Table */}
            <div className="contacts-table-container">

                {loading && (
                    <p className="contacts-message">
                        Loading contacts...
                    </p>
                )}

                {error && (
                    <p className="contacts-error">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <>
                        {contacts.length === 0 ? (
                            <div className="contacts-message">
                                No contacts found.
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="contacts-table">

                                    <thead>
                                        <tr>
                                            <th>CONTACT NAME</th>
                                            <th>CLIENT</th>
                                            <th>DESIGNATION</th>
                                            <th>EMAIL</th>
                                            <th>PHONE</th>
                                            <th>PRIMARY</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {contacts.map((contact) => (
                                            <tr key={contact.id}>
                                                <td className="contact-name">
                                                    {contact.name}
                                                </td>

                                                <td>
                                                    {contact.client?.name || "—"}
                                                </td>

                                                <td>
                                                    {contact.designation || "—"}
                                                </td>

                                                <td>
                                                    {contact.email || "—"}
                                                </td>

                                                <td>
                                                    {contact.phone || "—"}
                                                </td>

                                                <td>
                                                    <span
                                                        className={
                                                            contact.is_primary
                                                                ? "contact-status primary"
                                                                : "contact-status secondary"
                                                        }
                                                    >
                                                        {contact.is_primary
                                                            ? "Primary"
                                                            : "Secondary"}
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

            {/* Pagination */}
            {!loading && !error && (
                <div className="contacts-footer">

                    <span>
                        Showing {contacts.length} of {pagination.total} contacts
                    </span>

                    <div className="contacts-pagination">
                        <button
                            type="button"
                            disabled={page <= 1}
                            onClick={() => fetchContacts(search, page - 1)}
                        >
                            Previous
                        </button>

                        <span>
                            Page {pagination.current_page} of {pagination.last_page}
                        </span>

                        <button
                            type="button"
                            disabled={page >= pagination.last_page}
                            onClick={() => fetchContacts(search, page + 1)}
                        >
                            Next
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
}

export default Contacts;