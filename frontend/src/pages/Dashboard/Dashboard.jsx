import DashboardLayout from "../../components/Dashboard/DashboardLayout";
import StatCard from "../../components/Dashboard/StatCard";
import RecentActivity from "../../components/Dashboard/RecentActivity";
import Tasks from "../../components/Dashboard/Tasks";

const Dashboard = () => {
  return (
    <DashboardLayout>
      {/* Welcome section */}
      {/* Keep your existing stats cards here */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <RecentActivity />
        <Tasks />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;