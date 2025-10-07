import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  CircularProgress,
} from '@mui/material';
import {
  collection,
  getDocs,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../firebase';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    orders: 0,
    bookings: 0,
    staff: 0,
    revenue: 0,
    loading: true,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const ordersSnap = await getDocs(collection(db, 'orders'));
        const bookingsSnap = await getDocs(collection(db, 'bookings'));
        const staffSnap = await getDocs(collection(db, 'staff'));
        const reportsSnap = await getDocs(collection(db, 'reports'));

        const totalRevenue = reportsSnap.docs.reduce(
          (sum, doc) => sum + Number(doc.data().revenue || 0),
          0
        );

        setStats({
          orders: ordersSnap.size,
          bookings: bookingsSnap.size,
          staff: staffSnap.size,
          revenue: totalRevenue,
          loading: false,
        });
      } catch (err) {
        console.error('Dashboard Error:', err);
        setStats((prev) => ({ ...prev, loading: false }));
      }
    };

    fetchStats();
  }, []);

  const StatCard = ({ label, value }) => (
    <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
      <Typography variant="h6" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="h4" sx={{ mt: 1 }}>
        {value}
      </Typography>
    </Paper>
  );

  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Dashboard Overview
        </Typography>

        {stats.loading ? (
          <Box textAlign="center" mt={5}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={4} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard label="Total Orders" value={stats.orders} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard label="Table Bookings" value={stats.bookings} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard label="Staff Members" value={stats.staff} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard label="Total Revenue (₹)" value={stats.revenue.toFixed(2)} />
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default DashboardPage;


// import React from 'react';
// import { Box, Container, Typography, Grid, Paper, Button } from '@mui/material';

// const DashboardPage = () => {
//   return (
//     <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
//       <Container maxWidth="lg">
//         <Typography variant="h4" gutterBottom>
//           Dashboard
//         </Typography>

//         <Grid container spacing={3}>
//           {/* Orders */}
//           <Grid item xs={12} sm={6} md={3}>
//             <Paper sx={{ p: 2 }}>
//               <Typography variant="h6">Today's Orders</Typography>
//               <Typography variant="h4">24</Typography>
//             </Paper>
//           </Grid>

//           {/* Revenue */}
//           <Grid item xs={12} sm={6} md={3}>
//             <Paper sx={{ p: 2 }}>
//               <Typography variant="h6">Revenue</Typography>
//               <Typography variant="h4">₹18,500</Typography>
//             </Paper>
//           </Grid>

//           {/* Customers */}
//           <Grid item xs={12} sm={6} md={3}>
//             <Paper sx={{ p: 2 }}>
//               <Typography variant="h6">Customers</Typography>
//               <Typography variant="h4">73</Typography>
//             </Paper>
//           </Grid>

//           {/* Bookings */}
//           <Grid item xs={12} sm={6} md={3}>
//             <Paper sx={{ p: 2 }}>
//               <Typography variant="h6">Table Bookings</Typography>
//               <Typography variant="h4">12</Typography>
//             </Paper>
//           </Grid>

//           {/* Action Button Example */}
//           <Grid item xs={12}>
//             <Button variant="contained" color="primary">
//               Generate Report
//             </Button>
//           </Grid>
//         </Grid>
//       </Container>
//     </Box>
//   );
// };

// export default DashboardPage;


// // import { ShoppingCart, Users, Utensils, DollarSign } from "lucide-react";

// // const stats = [
// //   {
// //     icon: <ShoppingCart className="w-6 h-6 text-white" />,
// //     label: "Total Orders",
// //     value: "1,245",
// //     color: "bg-blue-600",
// //   },
// //   {
// //     icon: <Users className="w-6 h-6 text-white" />,
// //     label: "Customers",
// //     value: "894",
// //     color: "bg-green-600",
// //   },
// //   {
// //     icon: <Utensils className="w-6 h-6 text-white" />,
// //     label: "Menu Items",
// //     value: "58",
// //     color: "bg-orange-500",
// //   },
// //   {
// //     icon: <DollarSign className="w-6 h-6 text-white" />,
// //     label: "Revenue",
// //     value: "₹1,20,500",
// //     color: "bg-purple-600",
// //   },
// // ];

// // const DashboardPage = () => {
// //   return (
// //     <div>
// //       <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// //         {stats.map((stat, index) => (
// //           <div
// //             key={index}
// //             className="bg-white rounded-xl shadow-md p-5 flex items-center justify-between hover:shadow-lg transition"
// //           >
// //             <div className={`p-3 rounded-full ${stat.color}`}>
// //               {stat.icon}
// //             </div>
// //             <div className="text-right">
// //               <h3 className="text-sm text-gray-500">{stat.label}</h3>
// //               <p className="text-xl font-bold">{stat.value}</p>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default DashboardPage;
