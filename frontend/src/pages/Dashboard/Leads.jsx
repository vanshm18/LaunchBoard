
import { useState } from "react";

const Leads = () => {
  const [leads, setLeads] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      company: "Tech Solutions",
      status: "New",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@gmail.com",
      company: "Digital Works",
      status: "Contacted",
    },
    {
      id: 3,
      name: "Amit Kumar",
      email: "amit@gmail.com",
      company: "Apex Systems",
      status: "Converted",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      email: "sneha@gmail.com",
      company: "Creative Studio",
      status: "New",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    status: "New",
  });

  const statusStyles = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-yellow-50 text-yellow-600",
    Converted: "bg-green-50 text-green-600",
    Lost: "bg-red-50 text-red-600",
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newLead = {
      id: Date.now(),
      ...formData,
    };

    setLeads([...leads, newLead]);

    setFormData({
      name: "",
      email: "",
      company: "",
      status: "New",
    });

    setShowForm(false);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Leads</h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage and track your potential customers.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          + Add Lead
        </button>
      </div>

      {/* Add Lead Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-6"
        >
          <h3 className="font-semibold text-gray-800 mb-4">
            Add New Lead
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company Name"
              className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Converted">Converted</option>
              <option value="Lost">Lost</option>
            </select>

          </div>

          <div className="flex justify-end gap-3 mt-5">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"
            >
              Save Lead
            </button>
          </div>
        </form>
      )}

      {/* Leads Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 text-sm text-gray-500">
              <th className="py-4 font-medium">Name</th>
              <th className="py-4 font-medium">Email</th>
              <th className="py-4 font-medium">Company</th>
              <th className="py-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-gray-100 text-sm">
                <td className="py-4 font-medium text-gray-800">
                  {lead.name}
                </td>

                <td className="py-4 text-gray-500">{lead.email}</td>

                <td className="py-4 text-gray-500">
                  {lead.company || "-"}
                </td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[lead.status]}`}
                  >
                    {lead.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leads;
