import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
} from '@mui/material';

const MenuItemCard = ({ item, onEdit, onDelete }) => {
  return (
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
          {item.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={onEdit}>
          Edit
        </Button>
        <Button size="small" color="error" onClick={onDelete}>
          Delete
        </Button>
      </CardActions>
    </Card>
  );
};

export default MenuItemCard;

// // ✅ src/components/MenuItemCard.js
// import React from 'react';

// const MenuItemCard = ({ item , onEdit, onDelete }) => {
//   return (
//      <div className="bg-white p-4 shadow rounded space-y-2">
//       <h3 className="text-lg font-bold">{item.name}</h3>
//       <p className="text-gray-600">₹{item.price}</p>
//       <p className="text-sm text-gray-400">Category: {item.category}</p>
//       <div className="flex gap-3 pt-2">
//         <button
//           onClick={() => onEdit(item)}
//           className="text-blue-600 hover:underline"
//         >
//           Edit
//         </button>
//         <button
//           onClick={() => onDelete(item.id)}
//           className="text-red-600 hover:underline"
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MenuItemCard;

