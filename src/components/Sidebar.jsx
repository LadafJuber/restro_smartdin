import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const navItems = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/menu", label: "Menu" },
    { path: "/orders", label: "Orders" },
    { path: "/tables", label: "Tables" },
  ];

  return (
    <div className="w-64 min-h-screen bg-gray-800 text-white p-5 fixed">
      <h2 className="text-2xl font-bold mb-8 text-center">SmartDine</h2>
      <nav className="flex flex-col gap-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded hover:bg-gray-700 ${
                isActive ? "bg-blue-600" : ""
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
