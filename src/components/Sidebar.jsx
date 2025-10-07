import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  IconButton,
  Box,
} from '@mui/material';
import {
  Dashboard,
  Fastfood,
  ShoppingCart,
  EventSeat,
  People,
  BarChart,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
    { text: 'Menu', icon: <Fastfood />, path: '/menu' },
    { text: 'Orders', icon: <ShoppingCart />, path: '/orders' },
    { text: 'Bookings', icon: <EventSeat />, path: '/bookings' },
    { text: 'Staff', icon: <People />, path: '/staff' },
    { text: 'Reports', icon: <BarChart />, path: '/reports' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div>
      <Toolbar />
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
            selected={location.pathname === item.path}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{ width: { md: `calc(100% - ${drawerWidth}px)` }, ml: { md: `${drawerWidth}px` } }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Restaurant Admin Panel
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Desktop Sidebar */}
      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
    </>
  );
};

export default Sidebar;


// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Menu, X } from 'lucide-react';

// const Sidebar = () => {
//   const location = useLocation();
//   const [open, setOpen] = useState(false);

//   const menuItems = [
//     { name: 'Dashboard', path: '/dashboard' },
//     { name: 'Menu', path: '/menu' },
//     { name: 'Orders', path: '/orders' },
//     { name: 'Bookings', path: '/bookings' },
//     { name: 'Staff', path: '/staff' },
//     { name: 'Reports', path: '/reports' },
//   ];

//   return (
//     <>
//       {/* Hamburger for mobile */}
//       <div className="md:hidden flex items-center p-4 bg-white shadow justify-between">
//         <h1 className="text-lg font-bold text-indigo-600">Admin Panel</h1>
//         <button onClick={() => setOpen(!open)}>
//           {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//         </button>
//       </div>

//       {/* Sidebar */}
//       <div
//         className={`${
//           open ? 'block' : 'hidden'
//         } md:block bg-indigo-700 text-white min-h-screen w-full md:w-64 fixed md:relative z-10`}
//       >
//         <div className="p-4 text-2xl font-bold text-white hidden md:block">
//           Restaurant Admin
//         </div>
//         <nav className="flex flex-col gap-2 p-4">
//           {menuItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.path}
//               className={`px-4 py-2 rounded hover:bg-indigo-500 ${
//                 location.pathname === item.path ? 'bg-indigo-600' : ''
//               }`}
//               onClick={() => setOpen(false)} // close sidebar on mobile
//             >
//               {item.name}
//             </Link>
//           ))}
//         </nav>
//       </div>
//     </>
//   );
// };

// export default Sidebar;
