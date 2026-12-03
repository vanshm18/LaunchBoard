import { IoIosSearch } from "react-icons/io";

const Topbar = () => {
  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      {/* Search Bar */}
      <div className="flex w-96 bg-gray-100 rounded-xl">
        <IoIosSearch className="m-4 text-xl"/>
        
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-xl py-3 pr-4 text-sm outline-none"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-7 mr-4">

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
            U
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              User
            </p>
            <p className="text-xs text-gray-500">
              Account
            </p>
          </div>

          <span className="text-gray-400 text-sm">▼</span>

        </div>

      </div>
    </header>
  );
};

export default Topbar;
