import { useState } from "react";

const OrdersPage = () => {
  const [orders, setOrders] = useState([
    {
      id: 101,
      customer: "Rahul Sharma",
      items: ["Margherita Pizza", "Coke"],
      total: 370,
      status: "Pending",
    },
    {
      id: 102,
      customer: "Priya Desai",
      items: ["Chicken Biryani"],
      total: 300,
      status: "Completed",
    },
  ]);

  const [newOrder, setNewOrder] = useState({
    customer: "",
    items: "",
    total: "",
    status: "Pending",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setNewOrder({ ...newOrder, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newOrder.customer || !newOrder.items || !newOrder.total) return;

    const orderData = {
      ...newOrder,
      id: isEditing ? editId : Date.now(),
      items: newOrder.items.split(",").map((item) => item.trim()),
      total: parseFloat(newOrder.total),
    };

    if (isEditing) {
      setOrders(
        orders.map((order) => (order.id === editId ? orderData : order))
      );
      setIsEditing(false);
      setEditId(null);
    } else {
      setOrders([orderData, ...orders]);
    }

    setNewOrder({ customer: "", items: "", total: "", status: "Pending" });
  };

  const handleEdit = (order) => {
    setIsEditing(true);
    setEditId(order.id);
    setNewOrder({
      customer: order.customer,
      items: order.items.join(", "),
      total: order.total,
      status: order.status,
    });
  };

  const handleDelete = (id) => {
    setOrders(orders.filter((order) => order.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders Management</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6 bg-white p-5 rounded-xl shadow">
        <input
          type="text"
          name="customer"
          placeholder="Customer Name"
          value={newOrder.customer}
          onChange={handleChange}
          className="border rounded px-4 py-2"
        />
        <input
          type="text"
          name="items"
          placeholder="Items (comma separated)"
          value={newOrder.items}
          onChange={handleChange}
          className="border rounded px-4 py-2"
        />
        <input
          type="number"
          name="total"
          placeholder="Total ₹"
          value={newOrder.total}
          onChange={handleChange}
          className="border rounded px-4 py-2"
        />
        <select
          name="status"
          value={newOrder.status}
          onChange={handleChange}
          className="border rounded px-4 py-2"
        >
          <option>Pending</option>
          <option>Preparing</option>
          <option>Completed</option>
        </select>

        <div className="sm:col-span-4 text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {isEditing ? "Update Order" : "Add Order"}
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded-xl overflow-hidden">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total (₹)</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-4">{order.id}</td>
                <td className="p-4">{order.customer}</td>
                <td className="p-4">{order.items.join(", ")}</td>
                <td className="p-4">₹{order.total}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      order.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : order.status === "Preparing"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="p-4 space-x-2">
                  <button
                    onClick={() => handleEdit(order)}
                    className="text-sm px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(order.id)}
                    className="text-sm px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td className="p-4 text-center text-gray-500" colSpan="6">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
