// ✅ src/components/Navbar.js
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex items-center justify-between bg-white shadow p-4">
      <h1 className="text-xl font-bold text-indigo-600">Restaurant Admin</h1>
      {user && (
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
        >
          Logout
        </button>
      )}
    </div>
  );
};

export default Navbar;


// // ✅ src/components/Navbar.js
// import React from 'react';
// // import { signOut } from 'firebase/auth';
// // import { auth } from '../firebase';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';


// const Navbar = () => {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     await logout();
//     navigate('/login');
//   };
//   return (
//      <div className="flex items-center justify-between bg-white shadow p-4">
//       <h1 className="text-xl font-bold text-indigo-600">Restaurant Admin</h1>
//       {user && (
//         <button
//           onClick={handleLogout}
//           className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
//         >
//           Logout
//         </button>
//       )}
//     </div>
    
//   );
// };

// export default Navbar;




  




