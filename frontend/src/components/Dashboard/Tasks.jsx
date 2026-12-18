import { useEffect, useState } from "react";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = `${import.meta.env.VITE_API_URL}/api/tasks`;

  const priorityStyles = {
    Low: "bg-gray-100 text-gray-600",
    Medium: "bg-yellow-50 text-yellow-600",
    High: "bg-red-50 text-red-600",
  };

  const statusStyles = {
    Pending: "bg-yellow-50 text-yellow-600",
    "In Progress": "bg-blue-50 text-blue-600",
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_URL, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch tasks");
        }

        const upcomingTasks = (data.tasks || [])
          .filter((task) => task.status !== "Completed")
          .sort((a, b) => {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;

            return new Date(a.dueDate) - new Date(b.dueDate);
          })
          .slice(0, 5);

        setTasks(upcomingTasks);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6 min-w-0">
      <div className="mb-5 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          Upcoming Tasks
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Your pending tasks and deadlines.
        </p>
      </div>

      {loading ? (
        <p className="text-center py-6 text-gray-500">
          Loading tasks...
        </p>
      ) : error ? (
        <p className="text-center py-6 text-red-500 wrap-break-word">
          {error}
        </p>
      ) : tasks.length === 0 ? (
        <p className="text-center py-6 text-gray-500">
          No pending tasks. You're all caught up!
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-137.5 text-left">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="py-3 pr-4 font-medium">Task</th>
                <th className="py-3 pr-4 font-medium">Due Date</th>
                <th className="py-3 pr-4 font-medium">Priority</th>
                <th className="py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr
                  key={task._id}
                  className="border-b border-gray-100 text-sm"
                >
                  <td className="py-4 pr-4 font-medium text-gray-800 max-w-48 truncate">
                    {task.title}
                  </td>

                  <td className="py-4 pr-4 text-gray-500 whitespace-nowrap">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "Not set"}
                  </td>

                  <td className="py-4 pr-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${priorityStyles[task.priority]}`}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td className="py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusStyles[task.status]}`}
                    >
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Tasks;
