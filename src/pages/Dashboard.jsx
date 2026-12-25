import StatCard from "../components/StatCard";
import "./Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard">

            <h1>Dashboard</h1>
            <p>Welcome to your Enterprise Management System!</p>

            <div className="stats-container">

                <StatCard
                    title="Total Organizations"
                    value={12}
                />

                <StatCard
                    title="Total Clients"
                    value={48}
                />

                <StatCard
                    title="Total Projects"
                    value={25}
                />

                <StatCard
                    title="Total Users"
                    value={16}
                />

            </div>

        </div>
    );
}

export default Dashboard;