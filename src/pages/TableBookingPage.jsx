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
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../firebase';

const TableBookingPage = () => {
  const [bookings, setBookings] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '',
    status: '',
  });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'bookings'), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setBookings(data);
    });
    return () => unsub();
  }, []);

  const handleOpen = (booking = null) => {
    if (booking) {
      setEditId(booking.id);
      setFormData(booking);
    } else {
      setEditId(null);
      setFormData({ name: '', date: '', time: '', guests: '', status: '' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ name: '', date: '', time: '', guests: '', status: '' });
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (editId) {
      const docRef = doc(db, 'bookings', editId);
      await updateDoc(docRef, formData);
    } else {
      await addDoc(collection(db, 'bookings'), formData);
    }
    handleClose();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'bookings', id));
  };

  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Table Bookings
        </Typography>

        <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 2 }}>
          Add New Booking
        </Button>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>Guests</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>{booking.name}</TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell>{booking.time}</TableCell>
                  <TableCell>{booking.guests}</TableCell>
                  <TableCell>{booking.status}</TableCell>
                  <TableCell align="right">
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleOpen(booking)}
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      size="small"
                      color="error"
                      onClick={() => handleDelete(booking.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Add/Edit Dialog */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{editId ? 'Edit Booking' : 'Add Booking'}</DialogTitle>
          <DialogContent>
            <TextField
              label="Name"
              name="name"
              fullWidth
              margin="dense"
              value={formData.name}
              onChange={handleChange}
            />
            <TextField
              label="Date"
              name="date"
              type="date"
              fullWidth
              margin="dense"
              value={formData.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Time"
              name="time"
              fullWidth
              margin="dense"
              value={formData.time}
              onChange={handleChange}
            />
            <TextField
              label="Guests"
              name="guests"
              type="number"
              fullWidth
              margin="dense"
              value={formData.guests}
              onChange={handleChange}
            />
            <TextField
              label="Status"
              name="status"
              fullWidth
              margin="dense"
              value={formData.status}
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

export default TableBookingPage;

// import React from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
// } from '@mui/material';

// const mockBookings = [
//   {
//     id: 'TB001',
//     name: 'Rahul Verma',
//     date: '2025-06-17',
//     time: '7:30 PM',
//     guests: 4,
//     status: 'Confirmed',
//   },
//   {
//     id: 'TB002',
//     name: 'Sneha Patel',
//     date: '2025-06-17',
//     time: '8:00 PM',
//     guests: 2,
//     status: 'Pending',
//   },
// ];

// const TableBookingPage = () => {
//   return (
//     <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
//       <Container maxWidth="lg">
//         <Typography variant="h4" gutterBottom>
//           Table Bookings
//         </Typography>

//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>Booking ID</TableCell>
//                 <TableCell>Name</TableCell>
//                 <TableCell>Date</TableCell>
//                 <TableCell>Time</TableCell>
//                 <TableCell>Guests</TableCell>
//                 <TableCell>Status</TableCell>
//                 <TableCell align="right">Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {mockBookings.map((booking) => (
//                 <TableRow key={booking.id}>
//                   <TableCell>{booking.id}</TableCell>
//                   <TableCell>{booking.name}</TableCell>
//                   <TableCell>{booking.date}</TableCell>
//                   <TableCell>{booking.time}</TableCell>
//                   <TableCell>{booking.guests}</TableCell>
//                   <TableCell>{booking.status}</TableCell>
//                   <TableCell align="right">
//                     <Button variant="outlined" size="small" sx={{ mr: 1 }}>
//                       View
//                     </Button>
//                     <Button
//                       variant="contained"
//                       size="small"
//                       color={
//                         booking.status === 'Pending' ? 'primary' : 'success'
//                       }
//                     >
//                       {booking.status === 'Pending' ? 'Confirm' : 'Modify'}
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

// export default TableBookingPage;




// // // ✅ src/pages/TableBookingPage.js
// // import React, { useEffect, useState } from 'react';
// // import {
// //   collection,
// //   addDoc,
// //   onSnapshot,
// //   deleteDoc,
// //   updateDoc,
// //   doc,
// // } from 'firebase/firestore';
// // import { db } from '../firebase';

// // const TableBookingPage = () => {
// //   const [bookings, setBookings] = useState([]);
// //   const [formData, setFormData] = useState({
// //     name: '',
// //     table: '',
// //     time: '',
// //   });
// //   const [editId, setEditId] = useState(null);

// //   const handleChange = (e) =>
// //     setFormData({ ...formData, [e.target.name]: e.target.value });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (!formData.name || !formData.table || !formData.time) return;

// //     if (editId) {
// //       await updateDoc(doc(db, 'bookings', editId), {
// //         ...formData,
// //       });
// //       setEditId(null);
// //     } else {
// //       await addDoc(collection(db, 'bookings'), {
// //         ...formData,
// //       });
// //     }

// //     setFormData({ name: '', table: '', time: '' });
// //   };

// //   const handleEdit = (booking) => {
// //     setFormData(booking);
// //     setEditId(booking.id);
// //   };

// //   const handleDelete = async (id) => {
// //     await deleteDoc(doc(db, 'bookings', id));
// //   };

// //   useEffect(() => {
// //     const unsub = onSnapshot(collection(db, 'bookings'), (snapshot) => {
// //       const data = snapshot.docs.map((doc) => ({
// //         id: doc.id,
// //         ...doc.data(),
// //       }));
// //       setBookings(data);
// //     });

// //     return () => unsub();
// //   }, []);

// //   return (
// //     <div className="p-4">
// //       <h2 className="text-xl font-bold mb-4">Table Bookings</h2>
// //       <form onSubmit={handleSubmit} className="space-y-4 mb-6">
// //         <input
// //           type="text"
// //           name="name"
// //           placeholder="Customer Name"
// //           className="border p-2 w-full rounded"
// //           value={formData.name}
// //           onChange={handleChange}
// //         />
// //         <input
// //           type="number"
// //           name="table"
// //           placeholder="Table Number"
// //           className="border p-2 w-full rounded"
// //           value={formData.table}
// //           onChange={handleChange}
// //         />
// //         <input
// //           type="datetime-local"
// //           name="time"
// //           className="border p-2 w-full rounded"
// //           value={formData.time}
// //           onChange={handleChange}
// //         />
// //         <button
// //           type="submit"
// //           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
// //         >
// //           {editId ? 'Update Booking' : 'Book Table'}
// //         </button>
// //       </form>

// //       <div className="grid gap-4">
// //         {bookings.map((booking) => (
// //           <div
// //             key={booking.id}
// //             className="bg-white shadow p-4 rounded flex justify-between"
// //           >
// //             <div>
// //               <h3 className="font-semibold">{booking.name}</h3>
// //               <p className="text-sm">Table #{booking.table}</p>
// //               <p className="text-sm text-gray-500">
// //                 Time: {new Date(booking.time).toLocaleString()}
// //               </p>
// //             </div>
// //             <div className="space-x-3">
// //               <button
// //                 onClick={() => handleEdit(booking)}
// //                 className="text-blue-600 hover:underline"
// //               >
// //                 Edit
// //               </button>
// //               <button
// //                 onClick={() => handleDelete(booking.id)}
// //                 className="text-red-600 hover:underline"
// //               >
// //                 Delete
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default TableBookingPage;
