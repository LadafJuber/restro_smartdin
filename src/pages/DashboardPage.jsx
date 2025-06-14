import { ShoppingCart, Users, Utensils, DollarSign } from "lucide-react";

const stats = [
  {
    icon: <ShoppingCart className="w-6 h-6 text-white" />,
    label: "Total Orders",
    value: "1,245",
    color: "bg-blue-600",
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    label: "Customers",
    value: "894",
    color: "bg-green-600",
  },
  {
    icon: <Utensils className="w-6 h-6 text-white" />,
    label: "Menu Items",
    value: "58",
    color: "bg-orange-500",
  },
  {
    icon: <DollarSign className="w-6 h-6 text-white" />,
    label: "Revenue",
    value: "₹1,20,500",
    color: "bg-purple-600",
  },
];

const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-5 flex items-center justify-between hover:shadow-lg transition"
          >
            <div className={`p-3 rounded-full ${stat.color}`}>
              {stat.icon}
            </div>
            <div className="text-right">
              <h3 className="text-sm text-gray-500">{stat.label}</h3>
              <p className="text-xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
