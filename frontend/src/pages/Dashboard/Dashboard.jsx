import { useEffect, useState } from "react";
import {
  FaUser,
  FaUsers,
  FaTasks,
  FaCheckCircle,
} from "react-icons/fa";

import DashboardLayout from "../../components/Dashboard/DashboardLayout";
import StatCard from "../../components/Dashboard/StatCard";
import RecentActivity from "../../components/Dashboard/RecentActivity";
import Tasks from "../../components/Dashboard/Tasks";

const Dashboard = () => {
  const [stats, setStats] = useState({
    leads: 0,
    customers: 0,
    pendingTasks: 0,
    completedTasks: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;

        const [leadsRes, customersRes, tasksRes] = await Promise.all([
          fetch(`${API_URL}/api/leads`, {
            credentials: "include",
          }),
          fetch(`${API_URL}/api/customers`, {
            credentials: "include",
          }),
          fetch(`${API_URL}/api/tasks`, {
            credentials: "include",
          }),
        ]);

        if (!leadsRes.ok || !customersRes.ok || !tasksRes.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const leadsData = await leadsRes.json();
        const customersData = await customersRes.json();
        const tasksData = await tasksRes.json();

        const leads = leadsData.leads || [];
        const customers = customersData.customers || [];
        const tasks = tasksData.tasks || [];

        setStats({
          leads: leads.length,
          customers: customers.length,
          pendingTasks: tasks.filter(
            (task) => task.status !== "Completed"
          ).length,
          completedTasks: tasks.filter(
            (task) => task.status === "Completed"
          ).length,
        });
      } catch (error) {
        console.error("Dashboard data error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Loading Screen
  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">

          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>

          <h2 className="text-xl font-semibold text-gray-800 mt-6">
            Connecting to LaunchBoard...
          </h2>

          <p className="text-sm text-gray-500 mt-2 max-w-sm">
            Please wait while we load your dashboard.
            The server may take a moment to wake up.
          </p>

        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Total Leads"
          value={stats.leads}
          description="All registered leads"
          icon={<FaUser />}
        />

        <StatCard
          title="Total Customers"
          value={stats.customers}
          description="All registered customers"
          icon={<FaUsers />}
        />

        <StatCard
          title="Pending Tasks"
          value={stats.pendingTasks}
          description="Tasks awaiting completion"
          icon={<FaTasks />}
        />

        <StatCard
          title="Completed Tasks"
          value={stats.completedTasks}
          description="Successfully completed tasks"
          icon={<FaCheckCircle />}
        />
      </div>

      {/* Recent Activity and Tasks */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <RecentActivity />
        <Tasks />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
