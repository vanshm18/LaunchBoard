import { useEffect, useState } from "react";
import { FaPencilAlt, FaTrash } from "react-icons/fa";

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [leads, setLeads] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    type: "Call",
    description: "",
    relatedModel: "",
    relatedId: "",
  });

  useEffect(() => {
    fetchActivities();
    fetchLeads();
    fetchCustomers();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/activities`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();
      setActivities(data);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeads = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/leads`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();
      setLeads(data.leads || []);
    } catch (error) {
      console.error("Error fetching leads:", error);
      setLeads([]);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/customers`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();
      setCustomers(data.customers || []);
    } catch (error) {
      console.error("Error fetching customers:", error);
      setCustomers([]);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      type: "Call",
      description: "",
      relatedModel: "",
      relatedId: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `${import.meta.env.VITE_API_URL}/api/activities/${editingId}`
        : `${import.meta.env.VITE_API_URL}/api/activities`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to save activity");
      }

      resetForm();
      fetchActivities();
    } catch (error) {
      console.error("Error saving activity:", error);
    }
  };

  const handleEdit = (activity) => {
    setFormData({
      type: activity.type,
      description: activity.description,
      relatedModel: activity.relatedModel || "",
      relatedId: activity.relatedId || "",
    });

    setEditingId(activity._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this activity?")) {
      return;
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/activities/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete activity");
      }

      fetchActivities();
    } catch (error) {
      console.error("Error deleting activity:", error);
    }
  };

  const relatedOptions =
    formData.relatedModel === "Lead" ? leads : customers;

  const getRelatedName = (activity) => {
    const records =
      activity.relatedModel === "Lead" ? leads : customers;

    if (!Array.isArray(records)) {
      return "-";
    }

    const relatedId =
      typeof activity.relatedId === "object"
        ? activity.relatedId?._id
        : activity.relatedId;

    const relatedRecord = records.find(
      (record) => record._id === relatedId
    );

    return relatedRecord ? relatedRecord.name : "-";
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6 min-w-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Activities
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Track your interactions and updates
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          Add Activity
        </button>
      </div>

      {/* Add / Edit Activity Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5 mb-6"
        >
          <h3 className="font-semibold text-gray-800 mb-4">
            {editingId ? "Edit Activity" : "Add New Activity"}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Activity Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Lead Created">Lead Created</option>
                <option value="Customer Created">Customer Created</option>
                <option value="Call">Call</option>
                <option value="Email">Email</option>
                <option value="Meeting">Meeting</option>
                <option value="Status Changed">Status Changed</option>
                <option value="Note">Note</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter activity description"
                rows="3"
                required
                className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Related To
                </label>
                <select
                  name="relatedModel"
                  value={formData.relatedModel}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      relatedModel: e.target.value,
                      relatedId: "",
                    })
                  }
                  className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">None</option>
                  <option value="Lead">Lead</option>
                  <option value="Customer">Customer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Select {formData.relatedModel || "Record"}
                </label>
                <select
                  name="relatedId"
                  value={formData.relatedId}
                  onChange={handleChange}
                  disabled={!formData.relatedModel}
                  required={!!formData.relatedModel}
                  className="w-full min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">Select a record</option>
                  {(Array.isArray(relatedOptions) ? relatedOptions : []).map((record) => (
                    <option key={record._id} value={record._id}>
                      {record.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-start gap-3 mt-5">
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
              {editingId ? "Update Activity" : "Save Activity"}
            </button>
          </div>
        </form>
      )}

      {/* Activities Table */}
      {loading ? (
        <p className="text-center text-gray-500 py-8">
          Loading activities...
        </p>
      ) : activities.length === 0 ? (
        <p className="text-center text-gray-500 py-8">
          No activities found. Add your first activity.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 text-left">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="py-4 pr-4 font-medium whitespace-nowrap">Type</th>
                <th className="py-4 pr-4 font-medium">Description</th>
                <th className="py-4 pr-4 font-medium whitespace-nowrap">Related To</th>
                <th className="py-4 pr-4 font-medium whitespace-nowrap">Date</th>
                <th className="py-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {activities.map((activity) => (
                <tr
                  key={activity._id}
                  className="border-b border-gray-100 text-sm"
                >
                  <td className="py-4 pr-4 text-gray-700 whitespace-nowrap">
                    {activity.type}
                  </td>

                  <td className="py-4 pr-4 text-gray-600 max-w-sm wrap-break-word">
                    {activity.description}
                  </td>

                  <td className="py-4 pr-4 text-gray-600 whitespace-nowrap">
                    {activity.relatedModel
                      ? `${activity.relatedModel}: ${getRelatedName(activity)}`
                      : "-"}
                  </td>

                  <td className="py-4 pr-4 text-gray-500 whitespace-nowrap">
                    {new Date(activity.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEdit(activity)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <FaPencilAlt />
                      </button>

                      <button
                        onClick={() => handleDelete(activity._id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Activities;