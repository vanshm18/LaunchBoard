import { useEffect, useState } from "react";
import { FaPencilAlt, FaTrash } from "react-icons/fa";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    status: "Pending",
  });

  const API_URL = `${import.meta.env.VITE_API_URL}/api/tasks`;

  const statusStyles = {
    Pending: "bg-yellow-50 text-yellow-600",
    "In Progress": "bg-blue-50 text-blue-600",
    Completed: "bg-green-50 text-green-600",
  };

  const priorityStyles = {
    Low: "bg-gray-100 text-gray-600",
    Medium: "bg-yellow-50 text-yellow-600",
    High: "bg-red-50 text-red-600",
  };

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch tasks");
      }

      setTasks(data.tasks);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Reset Form
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
      status: "Pending",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Add / Update Task
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save task");
      }

      if (isEditing) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === editingId ? data.task : task
          )
        );
      } else {
        setTasks((prevTasks) => [data.task, ...prevTasks]);
      }

      resetForm();
    } catch (error) {
      alert(error.message);
    }
  };

  // Edit Task
  const handleEdit = (task) => {
    setEditingId(task._id);

    setFormData({
      title: task.title || "",
      description: task.description || "",
      dueDate: task.dueDate
        ? task.dueDate.split("T")[0]
        : "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
    });

    setShowForm(true);
  };

  // Delete Task
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
      }

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // Update Task Status
  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update task status");
      }

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id
            ? { ...task, status: newStatus }
            : task
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6 min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Tasks
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Manage your tasks and deadlines.
          </p>
        </div>

        <button
          onClick={() => {
            if (showForm && !editingId) {
              resetForm();
            } else {
              setEditingId(null);
              setFormData({
                title: "",
                description: "",
                dueDate: "",
                priority: "Medium",
                status: "Pending",
              });
              setShowForm(true);
            }
          }}
          className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          Add Task
        </button>
      </div>

      {/* Add / Edit Task Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5 mb-6"
        >
          <h3 className="font-semibold text-gray-800 mb-4">
            {editingId ? "Edit Task" : "Add New Task"}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Task Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter task title"
                required
                className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter task description"
                rows="3"
                className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-start gap-3 mt-5">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"
            >
              {editingId ? "Update Task" : "Save Task"}
            </button>
          </div>
        </form>
      )}

      {/* Tasks Table */}
      <div className="overflow-x-auto">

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
            No tasks found. Add your first task!
          </p>
        ) : (
          <table className="w-full min-w-187.5 text-left">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="py-4 pr-4 font-medium">Title</th>
                <th className="py-4 pr-4 font-medium whitespace-nowrap">Due Date</th>
                <th className="py-4 pr-4 font-medium">Priority</th>
                <th className="py-4 pr-4 font-medium">Status</th>
                <th className="py-4 font-medium text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr
                  key={task._id}
                  className="border-b border-gray-100 text-sm"
                >
                  <td className="py-4 pr-4 font-medium text-gray-800 max-w-xs">
                    <p className="wrap-break-word">{task.title}</p>
                    {task.description && (
                      <p className="text-xs text-gray-500 mt-1 font-normal wrap-break-word">
                        {task.description}
                      </p>
                    )}
                  </td>

                  <td className="py-4 pr-4 text-gray-500 whitespace-nowrap">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="py-4 pr-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${priorityStyles[task.priority]}`}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td className="py-4 pr-4">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task._id, e.target.value)
                      }
                      className={`px-3 py-1.5 rounded-full text-xs font-medium outline-none cursor-pointer whitespace-nowrap ${statusStyles[task.status]}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>

                  <td className="py-4">
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={() => handleEdit(task)}
                        className="text-blue-600 hover:text-blue-800 cursor-pointer"
                        title="Edit Task"
                      >
                        <FaPencilAlt size={15} />
                      </button>

                      <button
                        onClick={() => handleDelete(task._id)}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                        title="Delete Task"
                      >
                        <FaTrash size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
};

export default Tasks;