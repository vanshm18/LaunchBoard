
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";

const Topbar = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [userName, setUserName] = useState("Account");
  const [searchData, setSearchData] = useState({
    leads: [],
    customers: [],
    tasks: [],
  });

  const API_URL = import.meta.env.VITE_API_URL;

  // Fetch logged-in user and search data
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

  // Search across leads, customers and tasks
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
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      {/* Search Bar */}
      <div className="relative flex w-96 bg-gray-100 rounded-xl">
        <IoIosSearch className="m-4 text-xl text-gray-500" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search leads, customers, tasks..."
          className="w-full bg-transparent rounded-xl py-3 pr-4 text-sm outline-none"
        />

        {/* Search Results */}
        {query && (
          <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden">
            {results.length > 0 ? (
              results.map((item, index) => (
                <button
                  key={`${item.type}-${index}`}
                  onClick={() => handleResultClick(item.path)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition"
                >
                  <span className="text-sm text-gray-800">
                    {item.name}
                  </span>
                  <span className="text-xs text-gray-400">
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
      <div className="flex items-center gap-3 mr-4">
        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
          {userName.charAt(0).toUpperCase()}
        </div>

        <p className="text-sm font-semibold text-gray-800">
          {userName}
        </p>
      </div>

    </header>
  );
};

export default Topbar;
