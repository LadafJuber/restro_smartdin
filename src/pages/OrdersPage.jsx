import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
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
  deleteDoc,
  updateDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../firebase';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    customer: '',
    items: '',
    total: '',
    status: '',
  });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'orders'), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setOrders(data);
    });
    return () => unsub();
  }, []);

  const handleOpen = (order = null) => {
    if (order) {
      setEditId(order.id);
      setFormData(order);
    } else {
      setEditId(null);
      setFormData({ customer: '', items: '', total: '', status: '' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ customer: '', items: '', total: '', status: '' });
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (editId) {
      const docRef = doc(db, 'orders', editId);
      await updateDoc(docRef, formData);
    } else {
      await addDoc(collection(db, 'orders'), formData);
    }
    handleClose();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'orders', id));
  };

  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Orders
        </Typography>

        <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 2 }}>
          Add New Order
        </Button>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Customer</TableCell>
                <TableCell>Items</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.items}</TableCell>
                  <TableCell>{order.total}</TableCell>
                  <TableCell>{order.status}</TableCell>
                  <TableCell align="right">
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleOpen(order)}
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      size="small"
                      color="error"
                      onClick={() => handleDelete(order.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Dialog for Add/Edit */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{editId ? 'Edit Order' : 'Add Order'}</DialogTitle>
          <DialogContent>
            <TextField
              label="Customer Name"
              name="customer"
              fullWidth
              margin="dense"
              value={formData.customer}
              onChange={handleChange}
            />
            <TextField
              label="Items"
              name="items"
              fullWidth
              margin="dense"
              value={formData.items}
              onChange={handleChange}
            />
            <TextField
              label="Total Amount"
              name="total"
              fullWidth
              margin="dense"
              value={formData.total}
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
            <Button onClick={handleSubmit} variant="contained">
              {editId ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default OrdersPage;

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

// const mockOrders = [
//   {
//     id: 'ORD123',
//     customer: 'Amit Sharma',
//     items: '2x Biryani, 1x Coke',
//     total: '₹560',
//     status: 'Pending',
//   },
//   {
//     id: 'ORD124',
//     customer: 'Priya Mehra',
//     items: '1x Paneer Tikka',
//     total: '₹250',
//     status: 'Completed',
//   },
// ];

// const OrdersPage = () => {
//   return (
//     <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
//       <Container maxWidth="lg">
//         <Typography variant="h4" gutterBottom>
//           Orders
//         </Typography>

//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>Order ID</TableCell>
//                 <TableCell>Customer</TableCell>
//                 <TableCell>Items</TableCell>
//                 <TableCell>Total</TableCell>
//                 <TableCell>Status</TableCell>
//                 <TableCell align="right">Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {mockOrders.map((order) => (
//                 <TableRow key={order.id}>
//                   <TableCell>{order.id}</TableCell>
//                   <TableCell>{order.customer}</TableCell>
//                   <TableCell>{order.items}</TableCell>
//                   <TableCell>{order.total}</TableCell>
//                   <TableCell>{order.status}</TableCell>
//                   <TableCell align="right">
//                     <Button variant="outlined" size="small" sx={{ mr: 1 }}>
//                       View
//                     </Button>
//                     <Button
//                       variant="contained"
//                       size="small"
//                       color={order.status === 'Pending' ? 'primary' : 'success'}
//                     >
//                       {order.status === 'Pending' ? 'Mark Done' : 'Reorder'}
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

// export default OrdersPage;


// // ✅ src/pages/OrdersPage.js
// import React, { useEffect, useState } from 'react';
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   doc,
//   deleteDoc,
//   updateDoc,
// } from 'firebase/firestore';
// import { db } from '../firebase';

// const OrdersPage = () => {
//   const [orders, setOrders] = useState([]);
//   const [formData, setFormData] = useState({
//     customer: '',
//     items: '',
//     total: '',
//   });
//   const [editId, setEditId] = useState(null);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.customer || !formData.items || !formData.total) return;

//     if (editId) {
//       await updateDoc(doc(db, 'orders', editId), {
//         customer: formData.customer,
//         items: formData.items,
//         total: parseFloat(formData.total),
//       });
//       setEditId(null);
//     } else {
//       await addDoc(collection(db, 'orders'), {
//         customer: formData.customer,
//         items: formData.items,
//         total: parseFloat(formData.total),
//       });
//     }

//     setFormData({ customer: '', items: '', total: '' });
//   };

//   const handleEdit = (order) => {
//     setFormData(order);
//     setEditId(order.id);
//   };

//   const handleDelete = async (id) => {
//     await deleteDoc(doc(db, 'orders', id));
//   };

//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, 'orders'), (snapshot) => {
//       const data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setOrders(data);
//     });

//     return () => unsub();
//   }, []);

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">Orders Management</h2>
//       <form onSubmit={handleSubmit} className="space-y-4 mb-6">
//         <input
//           type="text"
//           name="customer"
//           placeholder="Customer Name"
//           className="border p-2 w-full rounded"
//           value={formData.customer}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="items"
//           placeholder="Items (comma-separated)"
//           className="border p-2 w-full rounded"
//           value={formData.items}
//           onChange={handleChange}
//         />
//         <input
//           type="number"
//           name="total"
//           placeholder="Total Amount"
//           className="border p-2 w-full rounded"
//           value={formData.total}
//           onChange={handleChange}
//         />
//         <button
//           type="submit"
//           className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
//         >
//           {editId ? 'Update Order' : 'Add Order'}
//         </button>
//       </form>

//       <div className="grid gap-4">
//         {orders.map((order) => (
//           <div
//             key={order.id}
//             className="bg-white shadow p-4 rounded flex justify-between"
//           >
//             <div>
//               <h3 className="font-semibold">{order.customer}</h3>
//               <p className="text-sm text-gray-600">
//                 Items: {order.items}
//               </p>
//               <p className="text-sm text-gray-500">Total: ₹{order.total}</p>
//             </div>
//             <div className="space-x-3">
//               <button
//                 onClick={() => handleEdit(order)}
//                 className="text-blue-600 hover:underline"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(order.id)}
//                 className="text-red-600 hover:underline"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OrdersPage;




