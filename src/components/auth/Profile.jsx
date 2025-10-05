// src/components/auth/Profile.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const Profile = () => {
    const { isLoggedIn, user, purchaseHistory, logout } = useAuth();
    const navigate = useNavigate();

    // 保护路由：如果未登录，重定向到登录页
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div style={styles.container}>
            <h2>个人中心</h2>
            
            <div style={styles.userInfo}>
                <p><strong>用户名:</strong> {user?.name}</p>
                <p><strong>邮箱:</strong> {user?.email}</p>
                <button onClick={logout} style={styles.logoutButton}>登出</button>
            </div>
            
            <h3 style={{ marginTop: '30px' }}>购买历史 ({purchaseHistory.length} 笔订单)</h3>
            
            {purchaseHistory.length === 0 ? (
                <p>您还没有购买记录。</p>
            ) : (
                <div style={styles.historyList}>
                    {purchaseHistory.map(order => (
                        <div key={order.orderId} style={styles.orderCard}>
                            <p><strong>订单号:</strong> {order.orderId}</p>
                            <p><strong>日期:</strong> {order.date}</p>
                            <p><strong>总额:</strong> <span style={styles.totalAmount}>${order.total.toFixed(2)}</span></p>
                            
                            <ul style={styles.itemsList}>
                                {order.items.map(item => (
                                    <li key={item.productId}>
                                        商品ID: {item.productId} x {item.quantity}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
            
        </div>
    );
};

// Styles for Profile.jsx
const styles = {
    container: {
        maxWidth: '800px',
        margin: '40px auto',
        padding: '20px',
    },
    userInfo: {
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        marginBottom: '30px',
    },
    logoutButton: {
        marginTop: '15px',
        padding: '10px 20px',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    historyList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
    },
    orderCard: {
        padding: '15px',
        border: '1px solid #eee',
        borderRadius: '4px',
        backgroundColor: '#f9f9f9',
    },
    totalAmount: {
        fontWeight: 'bold',
        color: '#E91E63',
    },
    itemsList: {
        listStyle: 'disc',
        marginLeft: '20px',
        marginTop: '10px',
        fontSize: '0.9em',
        color: '#666',
    }
};

export default Profile;