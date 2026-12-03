
import { useState } from "react";

const Tasks = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Follow up with Rahul Sharma",
      date: "Today",
      completed: false,
    },
    {
      id: 2,
      title: "Schedule meeting with Priya",
      date: "Tomorrow",
      completed: false,
    },
    {
      id: 3,
      title: "Update customer details",
      date: "Nov 30",
      completed: true,
    },
    {
      id: 4,
      title: "Contact new leads",
      date: "Dec 1",
      completed: false,
    },
  ]);

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          My Tasks
        </h2>

        <button className="text-sm text-blue-500 hover:text-blue-600 font-medium">
          View all
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {tasks.map((task) => (
          <div key={task.id} className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="w-4 h-4 accent-blue-500 cursor-pointer"
            />

            <div className="flex-1">
              <p
                className={`text-sm font-medium ${
                  task.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {task.title}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                {task.date}
              </p>
            </div>

            <span
              className={`text-xs px-3 py-1 rounded-full ${
                task.completed
                  ? "bg-green-50 text-green-600"
                  : "bg-blue-50 text-blue-600"
              }`}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Tasks;
