const StatCard = ({ title, value, description, icon }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            {value}
          </h2>
        </div>

        <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl">
          {icon}
        </div>
      </div>

      {description && (
        <p className="text-sm text-gray-500 mt-4 font-medium">
          {description}
        </p>
      )}
    </div>
  );
};

export default StatCard;