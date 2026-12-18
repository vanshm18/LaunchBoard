import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";
import { FaBars } from "react-icons/fa6";

const Topbar = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [userName, setUserName] = useState("Account");
  const [searchData, setSearchData] = useState({
    leads: [],
    customers: [],
    tasks: [],
  });

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, leadsRes, customersRes, tasksRes] = await Promise.all([
          fetch(`${API_URL}/api/auth/me`, { credentials: "include" }),
          fetch(`${API_URL}/api/leads`, { credentials: "include" }),
          fetch(`${API_URL}/api/customers`, { credentials: "include" }),
          fetch(`${API_URL}/api/tasks`, { credentials: "include" }),
        ]);

        if (userRes.ok) {
          const userData = await userRes.json();
          setUserName(
            userData.user?.name || userData.name || "Account"
          );
        }

        const leadsData = leadsRes.ok ? await leadsRes.json() : {};
        const customersData = customersRes.ok ? await customersRes.json() : {};
        const tasksData = tasksRes.ok ? await tasksRes.json() : {};

        setSearchData({
          leads: leadsData.leads || [],
          customers: customersData.customers || [],
          tasks: tasksData.tasks || [],
        });
      } catch (error) {
        console.error("Error fetching topbar data:", error);
      }
    };

    fetchData();
  }, [API_URL]);

  const query = search.trim().toLowerCase();

  const results = query
    ? [
        ...searchData.leads
          .filter((item) =>
            [item.name, item.email, item.company]
              .some((value) => value?.toLowerCase().includes(query))
          )
          .map((item) => ({
            name: item.name,
            type: "Lead",
            path: "/dashboard/leads",
          })),

        ...searchData.customers
          .filter((item) =>
            [item.name, item.email, item.company]
              .some((value) => value?.toLowerCase().includes(query))
          )
          .map((item) => ({
            name: item.name,
            type: "Customer",
            path: "/dashboard/customers",
          })),

        ...searchData.tasks
          .filter((item) =>
            item.title?.toLowerCase().includes(query)
          )
          .map((item) => ({
            name: item.title,
            type: "Task",
            path: "/dashboard/tasks",
          })),
      ].slice(0, 8)
    : [];

  const handleResultClick = (path) => {
    navigate(path);
    setSearch("");
  };

  return (
    <header className="min-h-20 bg-white border-b border-gray-200 flex items-center gap-3 px-4 sm:px-6 lg:px-8 justify-between">

      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="text-xl text-gray-700 lg:hidden shrink-0"
      >
        <FaBars />
      </button>

      {/* Search Bar */}
      <div className="relative flex flex-1 max-w-96 min-w-0 bg-gray-100 rounded-xl">
        <IoIosSearch className="m-3 sm:m-4 text-xl text-gray-500 shrink-0" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full min-w-0 bg-transparent rounded-xl py-3 pr-2 sm:pr-4 text-sm outline-none"
        />

        {/* Search Results */}
        {query && (
          <div className="absolute top-full left-0 mt-2 w-full min-w-64 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden">
            {results.length > 0 ? (
              results.map((item, index) => (
                <button
                  key={`${item.type}-${index}`}
                  onClick={() => handleResultClick(item.path)}
                  className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left hover:bg-gray-50 transition"
                >
                  <span className="text-sm text-gray-800 truncate">
                    {item.name}
                  </span>
                  <span className="text-xs text-gray-400 shrink-0">
                    {item.type}
                  </span>
                </button>
              ))
            ) : (
              <p className="px-4 py-4 text-sm text-gray-500">
                No results found.
              </p>
            )}
          </div>
        )}
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
          {userName.charAt(0).toUpperCase()}
        </div>

        <p className="hidden sm:block text-sm font-semibold text-gray-800 max-w-32 truncate">
          {userName}
        </p>
      </div>

    </header>
  );
};

export default Topbar;
