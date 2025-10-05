// src/components/auth/Register.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register, isLoading, error } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // 1. 触发异步注册操作
        const success = await register({ name, email, password });

        // 2. 注册成功后跳转
        if (success) {
            navigate('/profile'); 
        }
    };

    return (
        <div style={styles.container}>
            <h2>用户注册</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    type="text"
                    placeholder="用户名"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={styles.input}
                />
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
                
                {error && <p style={styles.errorText}>错误: {error}</p>}

                <button 
                    type="submit" 
                    disabled={isLoading}
                    style={styles.button}
                >
                    {isLoading ? '注册中...' : '注册'}
                </button>
            </form>
            <p style={styles.loginLink}>
                已有账户？<span onClick={() => navigate('/login')} style={styles.link}>去登录</span>
            </p>
        </div>
    );
};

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
export default Register;