import { useState, useEffect } from "react";
import { FaPencilAlt, FaTrash } from "react-icons/fa";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });

  const fetchCustomers = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/customers`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch customers");
      }

      setCustomers(data.customers);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      notes: "",
    });

    setEditingCustomer(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const isEditing = Boolean(editingCustomer);

      const url = isEditing
        ? `${import.meta.env.VITE_API_URL}/api/customers/${editingCustomer._id}`
        : `${import.meta.env.VITE_API_URL}/api/customers`;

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
        setCustomers((prevCustomers) =>
          prevCustomers.map((customer) =>
            customer._id === editingCustomer._id
              ? data.customer
              : customer
          )
        );
      } else {
        setCustomers((prevCustomers) => [
          data.customer,
          ...prevCustomers,
        ]);
      }

      resetForm();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);

    setFormData({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      company: customer.company || "",
      notes: customer.notes || "",
    });

    setShowForm(true);
  };

  const handleDelete = async (customerId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/customers/${customerId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete customer");
      }

      setCustomers((prevCustomers) =>
        prevCustomers.filter(
          (customer) => customer._id !== customerId
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6 min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Customers
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Manage and track your existing customers.
          </p>
        </div>

        <button
          onClick={() => {
            if (showForm && !editingCustomer) {
              resetForm();
            } else {
              setEditingCustomer(null);
              setFormData({
                name: "",
                email: "",
                phone: "",
                company: "",
                notes: "",
              });
              setShowForm(true);
            }
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium w-full sm:w-auto"
        >
          Add Customer
        </button>
      </div>

      {/* Add / Edit Customer Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5 mb-6"
        >
          <h3 className="font-semibold text-gray-800 mb-4">
            {editingCustomer ? "Edit Customer" : "Add New Customer"}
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

            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional Notes"
              rows="3"
              className="w-full min-w-0 md:col-span-2 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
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
              {editingCustomer ? "Update Customer" : "Save Customer"}
            </button>
          </div>
        </form>
      )}

      {/* Customers Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <p className="text-center py-6 text-gray-500">
            Loading customers...
          </p>
        ) : error ? (
          <p className="text-center py-6 text-red-500 wrap-break-word">
            {error}
          </p>
        ) : customers.length === 0 ? (
          <p className="text-center py-6 text-gray-500">
            No customers found. Add your first customer!
          </p>
        ) : (
          <table className="w-full min-w-187.5 text-left">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="py-4 pr-4 font-medium">Name</th>
                <th className="py-4 pr-4 font-medium">Email</th>
                <th className="py-4 pr-4 font-medium">Phone</th>
                <th className="py-4 pr-4 font-medium">Company</th>
                <th className="py-4 pr-4 font-medium">Notes</th>
                <th className="py-4 font-medium text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer._id}
                  className="border-b border-gray-100 text-sm"
                >
                  <td className="py-4 pr-4 font-medium text-gray-800 whitespace-nowrap">
                    {customer.name}
                  </td>

                  <td className="py-4 pr-4 text-gray-500">
                    {customer.email || "-"}
                  </td>

                  <td className="py-4 pr-4 text-gray-500 whitespace-nowrap">
                    {customer.phone || "-"}
                  </td>

                  <td className="py-4 pr-4 text-gray-500">
                    {customer.company || "-"}
                  </td>

                  <td className="py-4 pr-4 text-gray-500 max-w-xs truncate">
                    {customer.notes || "-"}
                  </td>

                  <td className="py-4">
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={() => handleEdit(customer)}
                        className="text-blue-600 hover:text-blue-800 cursor-pointer"
                        title="Edit Customer"
                      >
                        <FaPencilAlt size={15} />
                      </button>

                      <button
                        onClick={() => handleDelete(customer._id)}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                        title="Delete Customer"
                      >
                        <FaTrash size={15} />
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

export default Customers;
