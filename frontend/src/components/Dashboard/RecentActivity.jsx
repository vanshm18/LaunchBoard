
import { useEffect, useState } from "react";

const RecentActivity = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = `${import.meta.env.VITE_API_URL}/api/activities`;

  const getActivityIcon = (type) => {
    const icons = {
      "Lead Created": "👤",
      "Customer Created": "👥",
      Call: "📞",
      Email: "✉️",
      Meeting: "🤝",
      "Status Changed": "🔄",
      Note: "📝",
    };

    return icons[type] || "📌";
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor(
      (new Date() - new Date(date)) / 1000
    );

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 172800) return "Yesterday";

    return new Date(date).toLocaleDateString();
  };

  const fetchActivities = async () => {
    try {
      const response = await fetch(API_URL, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch activities");
      }

      setActivities(Array.isArray(data) ? data.slice(0, 5) : []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Recent Activity
        </h2>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500 text-center py-6">
          Loading activities...
        </p>
      ) : error ? (
        <p className="text-sm text-red-500 text-center py-6">
          {error}
        </p>
      ) : activities.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-6">
          No recent activities found.
        </p>
      ) : (
        <div className="flex flex-col gap-5">
          {activities.map((activity) => (
            <div
              key={activity._id}
              className="flex items-start gap-4"
            >
              <div className="w-10 h-10 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                {getActivityIcon(activity.type)}
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-800">
                  {activity.type}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {activity.description}
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  {getTimeAgo(activity.createdAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentActivity;