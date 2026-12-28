import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/authService";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

function Header() {

    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            navigate("/login", { replace: true });
        }
    };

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

                <div>
                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>

            </div>

        </header>
    );
}

export default Header;
