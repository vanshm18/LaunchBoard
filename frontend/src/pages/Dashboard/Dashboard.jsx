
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

  return (
    <DashboardLayout>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Total Leads"
          value={loading ? "..." : stats.leads}
          description="All registered leads"
          icon={<FaUser />}
        />

        <StatCard
          title="Total Customers"
          value={loading ? "..." : stats.customers}
          description="All registered customers"
          icon={<FaUsers />}
        />

        <StatCard
          title="Pending Tasks"
          value={loading ? "..." : stats.pendingTasks}
          description="Tasks awaiting completion"
          icon={<FaTasks />}
        />

        <StatCard
          title="Completed Tasks"
          value={loading ? "..." : stats.completedTasks}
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
