import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

const PrivateRoute = ({ children }) => {
  const [user, loading] = useAuthState(auth);
  if (loading) return null;
  return user ? children : <Navigate to="/login"/>;
};

export default PrivateRoute;



// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// // const PrivateRoute = ({ children }) => {
// //   const { user } = useAuth();
// //   // return user ? children : <Navigate to="/login" />;
// // };

// export default PrivateRoute;