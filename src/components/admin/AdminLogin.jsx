// src/components/admin/AdminLogin.jsx
import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { adminLogin, adminLoading, adminError } = useAdmin();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await adminLogin({ username, password });
        if (success) {
            navigate('/admin'); // 登录成功后跳转到管理员仪表板
        }
    };

    return (
        <div style={adminLoginStyles.container}>
            <h2>管理员登录</h2>
            <form onSubmit={handleSubmit} style={adminLoginStyles.form}>
                {/* 实际应用中，这里应使用 username 或 email 字段 */}
                <input type="text" placeholder="用户名 (admin)" value={username} onChange={(e) => setUsername(e.target.value)} required style={adminLoginStyles.input} />
                <input type="password" placeholder="密码 (123456)" value={password} onChange={(e) => setPassword(e.target.value)} required style={adminLoginStyles.input} />
                
                {adminError && <p style={{ color: 'red' }}>错误: {adminError}</p>}
                
                <button type="submit" disabled={adminLoading} style={adminLoginStyles.button}>
                    {adminLoading ? '登录中...' : '登录'}
                </button>
            </form>
        </div>
    );
};
// ... 样式定义（同 Login.jsx 样式，但颜色可以区分）
const adminLoginStyles = { container: {
        maxWidth: '400px',
        margin: '40px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        textAlign: 'center',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        marginTop: '20px',
    },
    input: {
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        fontSize: '1em',
    },
    button: {
        padding: '12px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '1.1em',
    },
    errorText: {
        color: 'red',
        fontSize: '0.9em',
    },
    registerLink: {
        marginTop: '15px',
        fontSize: '0.9em',
    },
    link: {
        color: '#007bff',
        cursor: 'pointer',
        marginLeft: '5px',
        textDecoration: 'underline',
    } }; 
export default AdminLogin;