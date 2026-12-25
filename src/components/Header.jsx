import "./Header.css";

function Header() {
    return (
        <header className="header">

            <h2>Enterprise Management</h2>

            <div className="header-right">
                <span className="organization-name">
                    My Organization
                </span>

                <div className="user-info">
                    <div className="user-avatar">A</div>
                    <span>Admin</span>
                </div>
            </div>

        </header>
    );
}

export default Header;