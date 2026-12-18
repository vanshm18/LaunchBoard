import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import { MdOutlineTaskAlt, MdOutlineHistory } from "react-icons/md";
import { LuLayoutDashboard } from "react-icons/lu";
import { FaUser, FaUsers, FaBars } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/logout`,
        {
          method: "POST",
          credentials: "include"
        }
      );

      if (response.ok) {
        onClose();
        navigate("/");
      } else {
        alert("Logout failed. Please try again.");
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to logout. Please try again.");
    }
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: <LuLayoutDashboard /> },
    { name: "Leads", path: "/dashboard/leads", icon: <FaUser /> },
    { name: "Customers", path: "/dashboard/customers", icon: <FaUsers /> },
    { name: "Tasks", path: "/dashboard/tasks", icon: <MdOutlineTaskAlt /> },
    { name: "Activities", path: "/dashboard/activities", icon: <MdOutlineHistory /> },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 w-64 h-screen bg-blue-600 text-white flex flex-col p-5 overflow-y-auto transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* Logo */}
        <div className="flex items-center justify-around mb-12">
          <div className="bg-white rounded-lg p-1">
            <img
              src={logo}
              alt="LaunchBoard"
              className="object-contain w-36"
            />
          </div>

          <button
            onClick={onClose}
            className="text-white text-2xl ml-2 shrink-0 lg:hidden"
          >
            <IoClose />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-white text-blue-600 font-semibold shadow-sm"
                    : "text-blue-50 hover:bg-blue-400"
                }`
              }
            >
              <span className="text-xl w-6 text-center">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-blue-50 hover:bg-blue-400 transition"
        >
          <span className="text-xl">⇥</span>
          <span>Logout</span>
        </button>

      </aside>
    </>
  );
};

export default Sidebar;
