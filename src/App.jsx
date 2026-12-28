import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

import Dashboard from "./pages/dashboard";
import Clients from "./pages/clients";
import Organizations from "./pages/Organizations";
import Contacts from "./pages/contacts";
import Projects from "./pages/projects";
import Login from "./pages/auth/Login";
import Register from "./pages/Register";


import "./App.css";

function App() {
    return (
        <Routes>
            {/* Public route */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes with common layout */}
            <Route
                element={
                    <ProtectedRoute>
                        <AppLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="organizations" element={<Organizations />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="/projects" element={<Projects />} />
            </Route>

            {/* Default route */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
}

export default App;