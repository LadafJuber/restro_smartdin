const Navbar = () => {
  return (
    <header className="h-16 bg-white shadow-md flex items-center justify-between px-6 fixed left-64 right-0 top-0 z-10">
      <h1 className="text-xl font-semibold text-gray-800">Restaurant Panel</h1>
      <div className="text-sm text-gray-600">Admin</div>
    </header>
  );
};

export default Navbar;
