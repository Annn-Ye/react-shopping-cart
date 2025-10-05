// src/components/common/UserStatus.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserStatus = () => {
    const { isLoggedIn, user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div style={statusStyles.container}>
            {isLoggedIn ? (
                <>
                    <span style={statusStyles.greeting}>欢迎, {user?.name}</span>
                    <button 
                        onClick={() => navigate('/profile')} 
                        style={statusStyles.profileButton}
                    >
                        个人中心
                    </button>
                    <button 
                        onClick={logout} 
                        style={statusStyles.logoutButton}
                    >
                        登出
                    </button>
                </>
            ) : (
                <button 
                    onClick={() => navigate('/login')} 
                    style={statusStyles.loginButton}
                >
                    登录 / 注册
                </button>
            )}
        </div>
    );
};

const statusStyles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    greeting: {
        marginRight: '10px',
        fontWeight: 'bold',
        color: '#333',
    },
    loginButton: {
        padding: '8px 20px',
        backgroundColor: '#f0ad4e',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    profileButton: {
        padding: '8px 15px',
        backgroundColor: '#5bc0de',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    logoutButton: {
        padding: '8px 15px',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
};

export default UserStatus