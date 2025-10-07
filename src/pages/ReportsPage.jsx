import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../firebase';

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    date: '',
    orders: '',
    revenue: '',
    topItem: '',
  });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'reports'), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setReports(data);
    });
    return () => unsub();
  }, []);

  const handleOpen = (report = null) => {
    if (report) {
      setEditId(report.id);
      setFormData(report);
    } else {
      setEditId(null);
      setFormData({ date: '', orders: '', revenue: '', topItem: '' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ date: '', orders: '', revenue: '', topItem: '' });
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (editId) {
      const ref = doc(db, 'reports', editId);
      await updateDoc(ref, formData);
    } else {
      await addDoc(collection(db, 'reports'), formData);
    }
    handleClose();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'reports', id));
  };

  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Reports
        </Typography>

        <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 2 }}>
          Add New Report
        </Button>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Total Orders</TableCell>
                <TableCell>Revenue</TableCell>
                <TableCell>Top Item</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>{report.orders}</TableCell>
                  <TableCell>{report.revenue}</TableCell>
                  <TableCell>{report.topItem}</TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      onClick={() => handleOpen(report)}
                      variant="outlined"
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="error"
                      onClick={() => handleDelete(report.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Dialog */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{editId ? 'Edit Report' : 'Add Report'}</DialogTitle>
          <DialogContent>
            <TextField
              label="Date"
              name="date"
              fullWidth
              margin="dense"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={formData.date}
              onChange={handleChange}
            />
            <TextField
              label="Total Orders"
              name="orders"
              type="number"
              fullWidth
              margin="dense"
              value={formData.orders}
              onChange={handleChange}
            />
            <TextField
              label="Revenue (₹)"
              name="revenue"
              fullWidth
              margin="dense"
              value={formData.revenue}
              onChange={handleChange}
            />
            <TextField
              label="Top Item"
              name="topItem"
              fullWidth
              margin="dense"
              value={formData.topItem}
              onChange={handleChange}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button variant="contained" onClick={handleSubmit}>
              {editId ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default ReportsPage;

// import React from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   TableContainer,
//   Button,
// } from '@mui/material';

// const mockReports = [
//   {
//     id: 'REP001',
//     date: '2025-06-16',
//     orders: 48,
//     revenue: '₹9,600',
//     topItem: 'Paneer Biryani',
//   },
//   {
//     id: 'REP002',
//     date: '2025-06-17',
//     orders: 64,
//     revenue: '₹12,400',
//     topItem: 'Chicken Tandoori',
//   },
// ];

// const ReportsPage = () => {
//   return (
//     <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
//       <Container maxWidth="lg">
//         <Typography variant="h4" gutterBottom>
//           Reports
//         </Typography>

//         <Button variant="contained" color="primary" sx={{ mb: 3 }}>
//           Export Report
//         </Button>

//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>Report ID</TableCell>
//                 <TableCell>Date</TableCell>
//                 <TableCell>Total Orders</TableCell>
//                 <TableCell>Total Revenue</TableCell>
//                 <TableCell>Top Item</TableCell>
//                 <TableCell align="right">Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {mockReports.map((report) => (
//                 <TableRow key={report.id}>
//                   <TableCell>{report.id}</TableCell>
//                   <TableCell>{report.date}</TableCell>
//                   <TableCell>{report.orders}</TableCell>
//                   <TableCell>{report.revenue}</TableCell>
//                   <TableCell>{report.topItem}</TableCell>
//                   <TableCell align="right">
//                     <Button variant="outlined" size="small">
//                       View Details
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Container>
//     </Box>
//   );
// };

// export default ReportsPage;



// // // ✅ src/pages/ReportsPage.js
// // import React, { useEffect, useState } from 'react';
// // import {
// //   collection,
// //   onSnapshot,
// //   query,
// //   where,
// // } from 'firebase/firestore';
// // import { db } from '../firebase';

// // const ReportsPage = () => {
// //   const [totalRevenue, setTotalRevenue] = useState(0);
// //   const [orderCount, setOrderCount] = useState(0);
// //   const [staffCount, setStaffCount] = useState(0);
// //   const [todayBookings, setTodayBookings] = useState(0);

// //   useEffect(() => {
// //     const unsubOrders = onSnapshot(collection(db, 'orders'), (snap) => {
// //       const orders = snap.docs.map((doc) => doc.data());
// //       setOrderCount(orders.length);
// //       const revenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
// //       setTotalRevenue(revenue);
// //     });

// //     const unsubStaff = onSnapshot(collection(db, 'staff'), (snap) => {
// //       setStaffCount(snap.size);
// //     });

// //     const today = new Date();
// //     today.setHours(0, 0, 0, 0);
// //     const startOfDay = today.toISOString();

// //     const q = query(
// //       collection(db, 'bookings'),
// //       where('time', '>=', startOfDay)
// //     );

// //     const unsubBookings = onSnapshot(q, (snap) => {
// //       setTodayBookings(snap.size);
// //     });

// //     return () => {
// //       unsubOrders();
// //       unsubStaff();
// //       unsubBookings();
// //     };
// //   }, []);

// //   return (
// //     <div className="p-4">
// //       <h2 className="text-xl font-bold mb-4">📊 Reports & Insights</h2>

// //       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
// //         <div className="bg-white shadow p-6 rounded">
// //           <p className="text-gray-600">Total Revenue</p>
// //           <h3 className="text-2xl font-bold text-green-600">₹{totalRevenue}</h3>
// //         </div>

// //         <div className="bg-white shadow p-6 rounded">
// //           <p className="text-gray-600">Total Orders</p>
// //           <h3 className="text-2xl font-bold">{orderCount}</h3>
// //         </div>

// //         <div className="bg-white shadow p-6 rounded">
// //           <p className="text-gray-600">Staff Members</p>
// //           <h3 className="text-2xl font-bold">{staffCount}</h3>
// //         </div>

// //         <div className="bg-white shadow p-6 rounded">
// //           <p className="text-gray-600">Bookings Today</p>
// //           <h3 className="text-2xl font-bold">{todayBookings}</h3>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ReportsPage;
