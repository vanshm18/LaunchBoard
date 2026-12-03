const RecentActivity = () => {
  const activities = [
    {
      title: "New lead added",
      description: "Rahul Sharma was added as a new lead.",
      time: "10 minutes ago",
      icon: "👤",
    },
    {
      title: "Lead converted",
      description: "Priya Verma was converted into a customer.",
      time: "1 hour ago",
      icon: "✓",
    },
    {
      title: "Customer updated",
      description: "Amit Kumar's details were updated.",
      time: "3 hours ago",
      icon: "✎",
    },
    {
      title: "New lead added",
      description: "Sneha Gupta was added as a new lead.",
      time: "Yesterday",
      icon: "👤",
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Recent Activity
        </h2>

        <button className="text-sm text-blue-500 hover:text-blue-600 font-medium">
          View all
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-4">

            <div className="w-10 h-10 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              {activity.icon}
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-800">
                {activity.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {activity.description}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {activity.time}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default RecentActivity;
