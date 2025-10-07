import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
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

const StaffPage = () => {
  const [staff, setStaff] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ name: '', role: '' });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'staff'), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setStaff(data);
    });
    return () => unsub();
  }, []);

  const handleOpen = (person = null) => {
    if (person) {
      setEditId(person.id);
      setFormData(person);
    } else {
      setEditId(null);
      setFormData({ name: '', role: '' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ name: '', role: '' });
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (editId) {
      const ref = doc(db, 'staff', editId);
      await updateDoc(ref, formData);
    } else {
      await addDoc(collection(db, 'staff'), formData);
    }
    handleClose();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'staff', id));
  };

  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Staff Management
        </Typography>

        <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 3 }}>
          Add New Staff
        </Button>

        <Grid container spacing={3}>
          {staff.map((person) => (
            <Grid item xs={12} sm={6} md={4} key={person.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{person.name}</Typography>
                  <Typography variant="subtitle1" color="text.secondary">
                    {person.role}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button onClick={() => handleOpen(person)} size="small">
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    variant="contained"
                    onClick={() => handleDelete(person.id)}
                  >
                    Remove
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Dialog Form */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{editId ? 'Edit Staff' : 'Add Staff'}</DialogTitle>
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
              label="Role"
              name="role"
              fullWidth
              margin="dense"
              value={formData.role}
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

export default StaffPage;


// import React from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   Grid,
//   Card,
//   CardContent,
//   CardActions,
//   Button,
// } from '@mui/material';

// const mockStaff = [
//   { id: 1, name: 'Ravi Kumar', role: 'Chef' },
//   { id: 2, name: 'Anjali Singh', role: 'Waiter' },
// ];

// const StaffPage = () => {
//   return (
//     <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
//       <Container maxWidth="lg">
//         <Typography variant="h4" gutterBottom>
//           Staff Management
//         </Typography>

//         <Button variant="contained" color="primary" sx={{ mb: 3 }}>
//           Add New Staff
//         </Button>

//         <Grid container spacing={3}>
//           {mockStaff.map((member) => (
//             <Grid item xs={12} sm={6} md={4} key={member.id}>
//               <Card>
//                 <CardContent>
//                   <Typography variant="h6">{member.name}</Typography>
//                   <Typography variant="subtitle1" color="text.secondary">
//                     {member.role}
//                   </Typography>
//                 </CardContent>
//                 <CardActions>
//                   <Button size="small" variant="outlined">
//                     Edit
//                   </Button>
//                   <Button size="small" variant="contained" color="error">
//                     Remove
//                   </Button>
//                 </CardActions>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Container>
//     </Box>
//   );
// };

// export default StaffPage;



// // // ✅ src/pages/StaffPage.js
// // import React, { useState, useEffect } from 'react';
// // import {
// //   collection,
// //   addDoc,
// //   onSnapshot,
// //   doc,
// //   deleteDoc,
// //   updateDoc,
// // } from 'firebase/firestore';
// // import { db } from '../firebase';

// // const StaffPage = () => {
// //   const [staffList, setStaffList] = useState([]);
// //   const [formData, setFormData] = useState({ name: '', role: '', phone: '' });
// //   const [editId, setEditId] = useState(null);

// //   const handleChange = (e) =>
// //     setFormData({ ...formData, [e.target.name]: e.target.value });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (!formData.name || !formData.role || !formData.phone) return;

// //     if (editId) {
// //       const ref = doc(db, 'staff', editId);
// //       await updateDoc(ref, formData);
// //       setEditId(null);
// //     } else {
// //       await addDoc(collection(db, 'staff'), formData);
// //     }

// //     setFormData({ name: '', role: '', phone: '' });
// //   };

// //   const handleEdit = (staff) => {
// //     setFormData(staff);
// //     setEditId(staff.id);
// //   };

// //   const handleDelete = async (id) => {
// //     await deleteDoc(doc(db, 'staff', id));
// //   };

// //   useEffect(() => {
// //     const unsub = onSnapshot(collection(db, 'staff'), (snapshot) => {
// //       const data = snapshot.docs.map((doc) => ({
// //         id: doc.id,
// //         ...doc.data(),
// //       }));
// //       setStaffList(data);
// //     });
// //     return () => unsub();
// //   }, []);

// //   return (
// //     <div className="p-4">
// //       <h2 className="text-xl font-bold mb-4">Staff Management</h2>
// //       <form onSubmit={handleSubmit} className="space-y-4 mb-6">
// //         <input
// //           type="text"
// //           name="name"
// //           placeholder="Name"
// //           className="border p-2 w-full rounded"
// //           value={formData.name}
// //           onChange={handleChange}
// //         />
// //         <input
// //           type="text"
// //           name="role"
// //           placeholder="Role"
// //           className="border p-2 w-full rounded"
// //           value={formData.role}
// //           onChange={handleChange}
// //         />
// //         <input
// //           type="text"
// //           name="phone"
// //           placeholder="Phone"
// //           className="border p-2 w-full rounded"
// //           value={formData.phone}
// //           onChange={handleChange}
// //         />
// //         <button
// //           type="submit"
// //           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
// //         >
// //           {editId ? 'Update' : 'Add'} Staff
// //         </button>
// //       </form>

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //         {staffList.map((staff) => (
// //           <div
// //             key={staff.id}
// //             className="bg-white p-4 shadow rounded flex justify-between"
// //           >
// //             <div>
// //               <h3 className="font-bold">{staff.name}</h3>
// //               <p className="text-sm">{staff.role}</p>
// //               <p className="text-sm text-gray-500">{staff.phone}</p>
// //             </div>
// //             <div className="space-x-3">
// //               <button
// //                 onClick={() => handleEdit(staff)}
// //                 className="text-blue-600 hover:underline"
// //               >
// //                 Edit
// //               </button>
// //               <button
// //                 onClick={() => handleDelete(staff.id)}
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

// // export default StaffPage;
