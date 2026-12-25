import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
    const menuItems = [
        "Dashboard",
        "Organizations",
        "Users",
        "Clients",
        "Contacts",
        "Projects"
    ];

    return (
        <div className="sidebar">
            <h2>Enterprise Management</h2>

            <nav>
    {menuItems.map((item) => {
        const path = item === "Dashboard"
            ? "/dashboard"
            : `/${item.toLowerCase()}`;

        return (
            <NavLink
                key={item}
                to={path}
                className={({ isActive }) =>
                    isActive ? "menu-link active" : "menu-link"
                }
            >
                {item}
            </NavLink>
        );
    })}
</nav>
        </div>
    );
}

export default Sidebar;