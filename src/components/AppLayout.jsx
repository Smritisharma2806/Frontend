import { Outlet } from "react-router-dom";
import Header from "./header";
import Sidebar from "./Sidebar";

function AppLayout() {
    return (
        <>
            <Header />
            <Sidebar />

            <main className="main-content">
                <Outlet />
            </main>
        </>
    );
}

export default AppLayout;