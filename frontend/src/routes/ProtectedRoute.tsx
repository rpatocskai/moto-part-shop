import { Navigate, Outlet } from 'react-router-dom';

export const ProtectedRoute = () => {
  // Később ezt a Zustand useAuthStore-ból olvassuk ki
  const token = localStorage.getItem('admin_token');

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};
