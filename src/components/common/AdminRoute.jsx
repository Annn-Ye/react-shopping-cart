// src/components/common/AdminRoute.jsx (使用新的 useAdmin hook)
import { useAdmin } from '../../context/AdminContext';
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
  const { isAdminLoggedIn } = useAdmin(); // 从 AdminContext 获取状态
  
  if (!isAdminLoggedIn) {
    // 未登录管理员，重定向到管理员登录页
    return <Navigate to="/admin/login" replace />; 
  }
  return <Outlet />; 
};

export default AdminRoute