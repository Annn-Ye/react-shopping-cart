// src/components/auth/Login.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, isLoading, error } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // 1. 触发异步登录操作
        const success = await login({ email, password });

        // 2. 根据结果导航
        if (success) {
            navigate('/profile'); // 登录成功后跳转到用户中心
        }

    };

    return (
        <div style={styles.container}>
            <h2>用户登录</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    type="email"
                    placeholder="邮箱"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="密码"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={styles.input}
                />
                
                {/* 错误信息展示 */}
                {error && <p style={styles.errorText}>错误: {error}</p>}

                <button 
                    type="submit" 
                    disabled={isLoading}
                    style={styles.button}
                >
                    {isLoading ? '登录中...' : '登录'}
                </button>
            </form>
            <p style={styles.registerLink}>
                还没有账户？<span onClick={() => navigate('/register')} style={styles.link}>去注册</span>
            </p>
        </div>
    );
};

// Styles for Login.jsx
const styles = {
    container: {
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
    }
};

export default Login