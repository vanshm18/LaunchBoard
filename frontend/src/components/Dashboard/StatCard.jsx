const StatCard = ({ title, value, description, icon }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-100 shadow-sm min-w-0">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2">
            {value}
          </h2>
        </div>

        <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl sm:text-2xl">
          {icon}
        </div>
      </div>

      {description && (
        <p className="text-xs sm:text-sm text-gray-500 mt-4 font-medium">
          {description}
        </p>
      )}
    </div>
  );
};

export default StatCard;
