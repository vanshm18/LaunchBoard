import { useState, useEffect } from "react";
import { FaPencilAlt, FaTrash, FaUserPlus } from "react-icons/fa";

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingLead, setEditingLead] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
    source: "Other",
  });

  const statusStyles = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-yellow-50 text-yellow-600",
    Converted: "bg-green-50 text-green-600",
    Lost: "bg-red-50 text-red-600",
  };

  const fetchLeads = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/leads`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch leads");
      }

      setLeads(data.leads);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const isEditing = Boolean(editingLead);

      const url = isEditing
        ? `${import.meta.env.VITE_API_URL}/api/leads/${editingLead._id}`
        : `${import.meta.env.VITE_API_URL}/api/leads`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      if (isEditing) {
        setLeads((prevLeads) =>
          prevLeads.map((lead) =>
            lead._id === editingLead._id ? data.lead : lead
          )
        );
      } else {
        setLeads((prevLeads) => [data.lead, ...prevLeads]);
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        status: "New",
        source: "Other",
      });

      setEditingLead(null);
      setShowForm(false);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (lead) => {
    setEditingLead(lead);

    setFormData({
      name: lead.name || "",
      email: lead.email || "",
      phone: lead.phone || "",
      company: lead.company || "",
      status: lead.status || "New",
      source: lead.source || "Other",
    });

    setShowForm(true);
  };

  const handleDelete = async (leadId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lead?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/leads/${leadId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete lead");
      }

      setLeads((prevLeads) =>
        prevLeads.filter((lead) => lead._id !== leadId)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const handleConvert = async (leadId) => {
    const confirmConvert = window.confirm(
      "Are you sure you want to convert this lead into a customer?"
    );

    if (!confirmConvert) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/leads/${leadId}/convert`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to convert lead");
      }

      setLeads((prevLeads) =>
        prevLeads.map((lead) =>
          lead._id === leadId
            ? { ...lead, status: "Converted" }
            : lead
        )
      );

      alert("Lead converted into customer successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingLead(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "New",
      source: "Other",
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6 min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Leads</h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage and track your potential customers.
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingLead(null);
            setFormData({
              name: "",
              email: "",
              phone: "",
              company: "",
              status: "New",
              source: "Other",
            });
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium w-full sm:w-auto"
        >
          Add Lead
        </button>
      </div>

      {/* Add Lead Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5 mb-6"
        >
          <h3 className="font-semibold text-gray-800 mb-4">
            {editingLead ? "Edit Lead" : "Add New Lead"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company Name"
              className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Converted">Converted</option>
              <option value="Lost">Lost</option>
            </select>

            <select
              name="source"
              value={formData.source}
              onChange={handleChange}
              className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Website">Website</option>
              <option value="Referral">Referral</option>
              <option value="Social Media">Social Media</option>
              <option value="Advertisement">Advertisement</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-5">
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
              {editingLead ? "Update Lead" : "Save Lead"}
            </button>
          </div>
        </form>
      )}

      {/* Leads Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <p className="text-center py-6 text-gray-500">
            Loading leads...
          </p>
        ) : error ? (
          <p className="text-center py-6 text-red-500 wrap-break-word">
            {error}
          </p>
        ) : leads.length === 0 ? (
          <p className="text-center py-6 text-gray-500">
            No leads found. Add your first lead!
          </p>
        ) : (
          <table className="w-full min-w-212.5 text-left">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="py-4 pr-4 font-medium">Name</th>
                <th className="py-4 pr-4 font-medium">Email</th>
                <th className="py-4 pr-4 font-medium">Phone</th>
                <th className="py-4 pr-4 font-medium">Company</th>
                <th className="py-4 pr-4 font-medium">Status</th>
                <th className="py-4 pr-4 font-medium">Source</th>
                <th className="py-4 font-medium text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead._id}
                  className="border-b border-gray-100 text-sm"
                >
                  <td className="py-4 pr-4 font-medium text-gray-800 whitespace-nowrap">
                    {lead.name}
                  </td>

                  <td className="py-4 pr-4 text-gray-500">
                    {lead.email || "-"}
                  </td>

                  <td className="py-4 pr-4 text-gray-500 whitespace-nowrap">
                    {lead.phone || "-"}
                  </td>

                  <td className="py-4 pr-4 text-gray-500">
                    {lead.company || "-"}
                  </td>

                  <td className="py-4 pr-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusStyles[lead.status]}`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td className="py-4 pr-4 text-gray-500 whitespace-nowrap">
                    {lead.source || "Other"}
                  </td>

                  <td className="py-4">
                    <div className="flex items-center justify-around gap-3">
                      <button
                        onClick={() => handleEdit(lead)}
                        className="text-blue-600 hover:text-blue-800 cursor-pointer"
                        title="Edit Lead"
                      >
                        <FaPencilAlt size={15} />
                      </button>

                      <button
                        onClick={() => handleDelete(lead._id)}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                        title="Delete Lead"
                      >
                        <FaTrash size={15} />
                      </button>

                      <button
                        onClick={() => handleConvert(lead._id)}
                        disabled={lead.status === "Converted"}
                        className="text-green-600 hover:text-green-800 disabled:text-gray-300 disabled:cursor-not-allowed"
                        title="Convert to Customer"
                      >
                        <FaUserPlus size={15} />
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

export default Leads;
