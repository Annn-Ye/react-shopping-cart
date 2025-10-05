// src/context/AdminContext.jsx
import React, { createContext, useReducer, useContext } from 'react';
import { initialAdminState, adminReducer } from './adminReducer';

export const AdminContext = createContext(initialAdminState);

const simulateApiCall = (data, delay = 1000) => new Promise(resolve => setTimeout(() => resolve(data), delay));

export const AdminProvider = ({ children }) => {
    const [state, dispatch] = useReducer(adminReducer, initialAdminState);

    // 核心异步函数：管理员登录
    const adminLogin = async ({ username, password }) => {
        // dispatch({ type: 'ADMIN_AUTH_START' }); // 实际应用中应该有加载状态
        
        // ❗❗ 这里应调用后端 API：/api/admin/login ❗❗
        try {
            const mockResponse = await simulateApiCall({
                user: { id: 999, username },
                token: 'mock-admin-jwt-token-999',
            });

            if (username !== 'admin' || password !== '123456') { // 模拟验证失败
                 throw new Error('管理员用户名或密码错误。');
            }
            
            localStorage.setItem('adminToken', mockResponse.token); 
            dispatch({ type: 'ADMIN_LOGIN_SUCCESS', payload: mockResponse });
            return true;
        } catch (err) {
            // dispatch({ type: 'ADMIN_AUTH_FAILURE', payload: { error: err.message } });
            console.error(err.message);
            return false;
        }
    };

    // 管理员登出
    const adminLogout = () => {
        localStorage.removeItem('adminToken'); 
        dispatch({ type: 'ADMIN_LOGOUT' });
    };

    const contextValue = {
        ...state,
        adminLogin,
        adminLogout,
    };

    return (
        <AdminContext.Provider value={contextValue}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => {
    return useContext(AdminContext);
};