import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from './pages/DashboardPage';
import MenuPage from './pages/MenuPage';
import OrdersPage from './pages/OrdersPage';
import TableBookingPage from './pages/TableBookingPage';
import StaffPage from './pages/StaffPage';
import ReportsPage from './pages/ReportsPage';
import LoginPage from './pages/LoginPage';
import PrivateRoute from './routers/PrivateRoute';
import { AuthProvider } from './context/AuthContext';
import AdminLoginPage from './pages/AdminLoginPage'

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="flex">
          <Sidebar />
          <div className="flex-1">
            <Navbar />
            <Routes>
              {/* 🔐 Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <DashboardPage />
                  </PrivateRoute>
                }
              />
              
              <Route
                path="/menu"
                element={
                  <PrivateRoute>
                    <MenuPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <PrivateRoute>
                    <OrdersPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/bookings"
                element={
                  <PrivateRoute>
                    <TableBookingPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/staff"
                element={
                  <PrivateRoute>
                    <StaffPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/reports"
                element={
                  <PrivateRoute>
                    <ReportsPage />
                  </PrivateRoute>
                }
              />

              {/* 🆓 Public Route */}
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;



// // src/App.js
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import LoginPage from './pages/LoginPage';
// import DashboardPage from './pages/DashboardPage';
// import MenuPage from './pages/MenuPage';
// import OrdersPage from './pages/OrdersPage';
// import TableBookingPage from './pages/TableBookingPage';
// import ReportsPage from './pages/ReportsPage';
// import StaffPage from './pages/StaffPage';
// import AdminLayout from './pages/admin';
// import ProtectedRoute from './components/ProtectedRoute';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LoginPage />} />

//         {/* All routes below use Admin layout */}
//         <Route
//           path="/dashboard"
//           element={<AdminLayout><DashboardPage /></AdminLayout>}
//         />
//         <Route
//           path="/menu"
//           element={<AdminLayout><MenuPage /></AdminLayout>}
//         />
//         <Route
//           path="/orders"
//           element={<AdminLayout><OrdersPage /></AdminLayout>}
//         />
//         <Route
//           path="/bookings"
//           element={<AdminLayout><TableBookingPage /></AdminLayout>}
//         />
//         <Route
//           path="/reports"
//           element={<AdminLayout><ReportsPage /></AdminLayout>}
//         />
//         <Route
//           path="/staff"
//           element={<AdminLayout><StaffPage /></AdminLayout>}
//         />
        

//       </Routes>
//     </Router>
//   );
// }

// export default App;

// // import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// // import Layout from "./layout/Layout";
// // import DashboardPage from "./pages/DashboardPage";
// // import MenuPage from "./pages/MenuPage";
// // import OrdersPage from "./pages/OrdersPage";
// // import LoginPage from './pages/LoginPage';

// // function App() {
// //   return (
// //     <Router>
// //       <Routes>       

// //         <Route path="/login" element={<LoginPage />} />
// //         <Route path="/" element={<Navigate to="/dashboard" />} />
// //         <Route path="/" element={<Layout />}>
// //         <Route path="/dashboard" element={<DashboardPage />} />
// //         <Route path="/menu" element={<MenuPage />} />
// //         <Route path="/orders" element={<OrdersPage />} />
// //         </Route>
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;
