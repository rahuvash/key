// src/components/features/dashboard/Dashboard.jsx (updated)
import { useState, useEffect } from "react";
import StatsCard from "./StatsCard/StatsCard";
import { dashboardAPI } from "../../../services/api/dashboard";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setIsLoading(true);
      const response = await dashboardAPI.getStats();
      setStats(response.data.data);
    } catch (err) {
      setError("Failed to load dashboard statistics");
      console.error("Error fetching dashboard stats:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Analytics</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatsCard
          title="Total Clients"
          value={stats?.totalClients || 0}
          color="purple"
          icon="clients"
        />
        <StatsCard
          title="Total Questions"
          value={stats?.totalQuestions || 0}
          color="blue"
          icon="questions"
        />
        <StatsCard
          title="Total Tests"
          value={stats?.totalTests || 0}
          color="green"
          icon="forms"
        />
        <StatsCard
          title="Total Tests Result"
          value={stats?.totalTestResults || 0}
          color="red"
          icon="forms"
        />

        <StatsCard
          title="Total Forms"
          value={stats?.totalForms || 0}
          color="yellow"
          icon="progress"
        />
      </div>

      <div className="text-center text-gray-500 text-sm mt-8">
        <p>2025 © KeyBridge Admin Panel</p>
      </div>
    </div>
  );
};

export default Dashboard;
