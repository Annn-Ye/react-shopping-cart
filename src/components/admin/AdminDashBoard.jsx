// src/components/admin/AdminDashboard.jsx
import React from 'react';
import ProductManagement from './ProductManagement';
import { useAdmin } from '../../context/AdminContext';

const AdminDashboard = () => {
    const { adminUser, adminLogout } = useAdmin(); 

    return (
        <div style={dashboardStyles.container}>
            <h2>管理员面板 - 欢迎, {adminUser?.username}</h2>
            <button onClick={adminLogout} style={{ float: 'right', backgroundColor: '#dc3545', color: 'white', padding: '10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                安全登出
            </button>
            <h2>管理员面板</h2>
            <p>欢迎回来，管理员！在这里管理您的商品。</p>

            {/* ⚠️ 实际应用中，这里会有订单管理、用户管理等组件的导航 ⚠️ */}
            
            <div style={dashboardStyles.module}>
                <ProductManagement />
            </div>
        </div>
    );
};

const dashboardStyles = {
    container: {
        maxWidth: '1000px',
        margin: '40px auto',
        padding: '20px',
    },
    module: {
        marginTop: '30px',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
    }
};

export default AdminDashboard;