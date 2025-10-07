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
  CardMedia,
} from '@mui/material';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../firebase';

const MenuPage = () => {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
  });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'menuItems'), (snapshot) => {
      const fetched = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setItems(fetched);
    });
    return () => unsub();
  }, []);

  const handleOpen = (item = null) => {
    if (item) {
      setEditId(item.id);
      setFormData(item);
    } else {
      setEditId(null);
      setFormData({ name: '', description: '', price: '', image: '' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ name: '', description: '', price: '', image: '' });
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (editId) {
      const itemRef = doc(db, 'menuItems', editId);
      await updateDoc(itemRef, formData);
    } else {
      await addDoc(collection(db, 'menuItems'), formData);
    }
    handleClose();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'menuItems', id));
  };

  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Menu Items
        </Typography>

        <Button variant="contained" color="primary" onClick={() => handleOpen()}>
          Add New Item
        </Button>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          {items.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card>
                <CardMedia
                  component="img"
                  height="160"
                  image={item.image}
                  alt={item.name}
                />
                <CardContent>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    ₹{item.price}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button onClick={() => handleOpen(item)}>Edit</Button>
                  <Button color="error" onClick={() => handleDelete(item.id)}>
                    Delete
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Dialog Form */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{editId ? 'Edit Item' : 'Add Menu Item'}</DialogTitle>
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
              label="Description"
              name="description"
              fullWidth
              margin="dense"
              value={formData.description}
              onChange={handleChange}
            />
            <TextField
              label="Price"
              name="price"
              fullWidth
              margin="dense"
              value={formData.price}
              onChange={handleChange}
            />
            <TextField
              label="Image URL"
              name="image"
              fullWidth
              margin="dense"
              value={formData.image}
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

export default MenuPage;


// import React from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   Grid,
//   Paper,
//   Button,
//   Card,
//   CardContent,
//   CardActions,
//   CardMedia,
// } from '@mui/material';

// const mockMenuItems = [
//   {
//     id: 1,
//     name: 'Margherita Pizza',
//     description: 'Classic cheese pizza with tomato sauce',
//     price: '₹250',
//     image: 'https://source.unsplash.com/400x300/?pizza',
//   },
//   {
//     id: 2,
//     name: 'Veg Biryani',
//     description: 'Spicy and flavorful rice dish',
//     price: '₹180',
//     image: 'https://source.unsplash.com/400x300/?biryani',
//   },
// ];

// const MenuPage = () => {
//   return (
//     <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
//       <Container maxWidth="lg">
//         <Typography variant="h4" gutterBottom>
//           Menu Items
//         </Typography>

//         <Button variant="contained" color="primary" sx={{ mb: 3 }}>
//           Add New Item
//         </Button>

//         <Grid container spacing={4}>
//           {mockMenuItems.map((item) => (
//             <Grid item xs={12} sm={6} md={4} key={item.id}>
//               <MenuItemCard item={item} onEdit={() => {}} onDelete={() => {}} />

//              <Card>
//                 <CardMedia
//                   component="img"
//                   height="180"
//                   image={item.image}
//                   alt={item.name}
//                 />
//                 <CardContent>
//                   <Typography variant="h6">{item.name}</Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     {item.description}
//                   </Typography>
//                   <Typography variant="subtitle1" sx={{ mt: 1 }}>
//                     {item.price}
//                   </Typography>
//                 </CardContent>
//                 <CardActions>
//                   <Button size="small" color="primary">
//                     Edit
//                   </Button>
//                   <Button size="small" color="error">
//                     Delete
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

// export default MenuPage;


// // // ✅ src/pages/MenuPage.js
// // import React, { useState, useEffect } from 'react';
// // import { db } from '../firebase';
// // import {
// //   collection,
// //   addDoc,
// //   onSnapshot,
// //   query,
// //   orderBy,
// //   deleteDoc,
// //   doc,
// //   updateDoc,
// // } from 'firebase/firestore';
// // import MenuItemCard from '../components/MenuItemCard';

// // const MenuPage = () => {
// //   const [menuItems, setMenuItems] = useState([]);
// //   const [formData, setFormData] = useState({
// //     name: '',
// //     price: '',
// //     category: ''
// //   });

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };



// //   useEffect(() => {
// //     const q = query(collection(db, 'menu'), orderBy('name'));
// //     const unsub = onSnapshot(q, (snapshot) => {
// //       const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
// //       setMenuItems(items);
// //     });

// //     return () => unsub();
// //   }, []);

// // const [editId, setEditId] = useState(null);

// // const handleAddItem = async (e) => {
// //   e.preventDefault();

// //   if (!formData.name || !formData.price || !formData.category) return;

// //   if (editId) {
// //     // 🔁 Update
// //     const itemRef = doc(db, 'menu', editId);
// //     await updateDoc(itemRef, {
// //       name: formData.name,
// //       price: parseFloat(formData.price),
// //       category: formData.category,
// //     });
// //     setEditId(null);
// //   } else {
// //     // ➕ Add New
// //     await addDoc(collection(db, 'menu'), {
// //       name: formData.name,
// //       price: parseFloat(formData.price),
// //       category: formData.category,
// //     });
// //   }

// //   setFormData({ name: '', price: '', category: '' });
// // };

// // const handleEdit = (item) => {
// //   setFormData({
// //     name: item.name,
// //     price: item.price,
// //     category: item.category,
// //   });
// //   setEditId(item.id);
// // };

// // const handleDelete = async (id) => {
// //   await deleteDoc(doc(db, 'menu', id));
// // };

// //   return (
// //     <div className="p-4">
// //       <h2 className="text-xl font-semibold mb-4">Add Menu Item</h2>
// //       <form onSubmit={handleAddItem} className="space-y-4 mb-6">
// //         <input
// //           type="text"
// //           name="name"
// //           placeholder="Item Name"
// //           className="border px-4 py-2 w-full rounded"
// //           value={formData.name}
// //           onChange={handleChange}
// //         />
// //         <input
// //           type="number"
// //           name="price"
// //           placeholder="Price"
// //           className="border px-4 py-2 w-full rounded"
// //           value={formData.price}
// //           onChange={handleChange}
// //         />
// //         <input
// //           type="text"
// //           name="category"
// //           placeholder="Category"
// //           className="border px-4 py-2 w-full rounded"
// //           value={formData.category}
// //           onChange={handleChange}
// //         />
// //         <button
// //           type="submit"
// //           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
// //         >
// //           Add Item
// //         </button>
// //       </form>

// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //         {menuItems.map(item => (
// //           <MenuItemCard
// //   key={item.id}
// //   item={item}
// //   onEdit={handleEdit}
// //   onDelete={handleDelete}
// // />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default MenuPage;


