import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/header";
import Dashboard from "./pages/dashboard";
import Clients from "./pages/clients";
import Organizations from "./pages/organization";
import Contacts from "./pages/contacts";
import Projects from "./pages/projects";
import Login from "./pages/auth/Login";


import "./App.css";

function App() {
    return (
        <div className="app">

            <Header />

            <div className="dashboard-layout">

                <Sidebar />

                <main className="main-content">

                    <Routes>

                        
                        <Route path="/" element={<Navigate to="/dashboard" />} />

                        <Route path="/login" element={<Login />} />
                        
                        <Route path="/dashboard" element={<Dashboard />} />

                        <Route path="/organizations" element={<Organizations />} />

                        <Route path="/clients" element={<Clients />} />

                        <Route path="/contacts" element={<Contacts />} />

                        <Route path="/projects" element={<Projects />} />
                    </Routes>

                </main>

            </div>

        </div>
    );
}

export default App;