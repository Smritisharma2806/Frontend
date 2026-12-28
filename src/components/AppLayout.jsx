
import { Outlet } from "react-router-dom";
import Header from "./header";
import Sidebar from "./Sidebar";
import "./AppLayout.css";

function AppLayout() {
    return (
        <div className="app-layout">

            <Header />

            <div className="app-body">
                <Sidebar />

                <main className="main-content">
                    <Outlet />
                </main>
            </div>

        </div>
    );
}

export default AppLayout;
