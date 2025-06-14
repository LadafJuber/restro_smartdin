import { useState } from "react";

const initialItems = [
  { id: 1, name: "Margherita Pizza", category: "Pizza", price: 250, status: "Available" },
  { id: 2, name: "Chicken Biryani", category: "Rice", price: 300, status: "Available" },
  { id: 3, name: "Cold Coffee", category: "Beverage", price: 120, status: "Unavailable" },
];

const MenuPage = () => {
  const [menuItems, setMenuItems] = useState(initialItems);
  const [newItem, setNewItem] = useState({ name: "", category: "", price: "", status: "Available" });

  const handleChange = (e) => {
    setNewItem({ ...newItem, [e.target.name]: e.target.value });
  };

 const handleFormSubmit = (e) => {
  e.preventDefault();

  if (!newItem.name || !newItem.category || !newItem.price) return;

  if (isEditing) {
    const updatedItems = menuItems.map((item) =>
      item.id === editId ? { ...item, ...newItem, price: parseFloat(newItem.price) } : item
    );
    setMenuItems(updatedItems);
    setIsEditing(false);
    setEditId(null);
  } else {
    const newEntry = {
      id: Date.now(),
      ...newItem,
      price: parseFloat(newItem.price),
    };
    setMenuItems([newEntry, ...menuItems]);
  }

  // Reset form
  setNewItem({ name: "", category: "", price: "", status: "Available" });
};


  const handleDelete = (id) => {
    setMenuItems(menuItems.filter((item) => item.id !== id));
  };

  
  const [isEditing, setIsEditing] = useState(false);
const [editId, setEditId] = useState(null);
const handleEdit = (item) => {
  setIsEditing(true);
  setEditId(item.id);
  setNewItem({
    name: item.name,
    category: item.category,
    price: item.price,
    status: item.status,
  });
};


  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Menu Management</h1>

      {/* Add Form */}
      <form
        onSubmit={handleFormSubmit}
        className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6 bg-white p-5 rounded-xl shadow"
      >
        <input
          type="text"
          name="name"
          value={newItem.name}
          onChange={handleChange}
          placeholder="Food Name"
          className="border rounded px-4 py-2 w-full"
        />
        <input
          type="text"
          name="category"
          value={newItem.category}
          onChange={handleChange}
          placeholder="Category"
          className="border rounded px-4 py-2 w-full"
        />
        <input
          type="number"
          name="price"
          value={newItem.price}
          onChange={handleChange}
          placeholder="Price (₹)"
          className="border rounded px-4 py-2 w-full"
        />
        <select
          name="status"
          value={newItem.status}
          onChange={handleChange}
          className="border rounded px-4 py-2 w-full"
        >
          <option value="Available">Available</option>
          <option value="Unavailable">Unavailable</option>
        </select>

        <div className="sm:col-span-4 text-right">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {isEditing ? "Update Item" : "Add Item"}
            </button>
        </div>
      </form>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded-xl overflow-hidden">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price (₹)</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-4">{item.name}</td>
                <td className="p-4">{item.category}</td>
                <td className="p-4">₹{item.price}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      item.status === "Available" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="p-4 space-x-2">
                  <button
  onClick={() => handleEdit(item)}
  className="text-sm px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
>
  Edit
</button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-sm px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {menuItems.length === 0 && (
              <tr>
                <td className="p-4 text-center text-gray-500" colSpan="5">
                  No items found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MenuPage;
