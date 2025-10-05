// src/context/AuthContext.jsx
import React, { createContext, useReducer, useContext } from 'react';
import { initialUserState } from '../data/initialData';
import { authReducer } from './authReducer';

export const AuthContext = createContext(initialUserState);

// 模拟 API 延迟
const simulateApiCall = (data, delay = 1000) => new Promise(resolve => setTimeout(() => resolve(data), delay));

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialUserState);

 // 新增核心异步函数：注册
    const register = async ({ name, email, password }) => {
        dispatch({ type: 'AUTH_START' });
        try {
            // ❗❗ 这里是模拟向后端发送注册请求 ❗❗
            // 假设后端创建用户成功，并直接返回 user 对象和 token
            const mockResponse = await simulateApiCall({
                user: { id: Date.now(), name, email }, // 使用时间戳作为模拟 ID
                token: `mock-jwt-token-for-${email}`,
            });

            if (email === 'exists@test.com') { // 模拟注册失败
                 throw new Error('该邮箱已被注册。');
            }
            
            localStorage.setItem('authToken', mockResponse.token); 
            dispatch({ type: 'LOGIN_SUCCESS', payload: mockResponse });
            return true;
        } catch (err) {
            dispatch({ type: 'AUTH_FAILURE', payload: { error: err.message || '注册失败' } });
            return false;
        }
    };

    // 核心异步函数：登录
    const login = async ({ email, password }) => {
        dispatch({ type: 'AUTH_START' });
        try {
            // ❗❗ 这里是与后端交互的重点 ❗❗
            // 假设后端验证成功，并返回 user 对象和 token
            const mockResponse = await simulateApiCall({
                user: { id: 1, name: '用户A', email },
                token: 'mock-jwt-token-12345',
            });

            if (email === 'fail@test.com') { // 模拟登录失败
                 throw new Error('用户名或密码错误。');
            }
            
            // 实际操作：将 token 存储到 localStorage
            localStorage.setItem('authToken', mockResponse.token); 

            dispatch({ type: 'LOGIN_SUCCESS', payload: mockResponse });
            return true; // 登录成功
        } catch (err) {
            dispatch({ type: 'AUTH_FAILURE', payload: { error: err.message || '登录失败' } });
            return false; // 登录失败
        }
    };

    // 登出
    const logout = () => {
        // 实际操作：移除本地存储的 token
        localStorage.removeItem('authToken'); 
        dispatch({ type: 'LOGOUT' });
    };

    const recordPurchaseHistory = (order) => {
    dispatch({ type: 'ADD_TO_HISTORY', payload: order }); // 需要在 authReducer 中添加此 action
};

    // 完整的 context value
    const contextValue = {
        ...state,
        login,
        logout,
        register,
        recordPurchaseHistory, // 暴露方法
        // 其他如 register, updateProfile, fetchHistory 等方法后续添加
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};