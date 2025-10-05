// src/context/adminReducer.js

export const adminReducer = (state, action) => {
    switch (action.type) {
        case 'ADMIN_LOGIN_SUCCESS':
            return {
                ...state,
                isAdminLoggedIn: true,
                adminUser: action.payload.user, // 仅包含管理员信息
                adminToken: action.payload.token,
                adminLoading: false,
                adminError: null,
            };
        
        case 'ADMIN_LOGOUT':
            return {
                ...state,
                isAdminLoggedIn: false,
                adminUser: null,
                adminToken: null,
            };
        // 实际应用中，还需要添加 'ADMIN_AUTH_START' 和 'ADMIN_AUTH_FAILURE'
        default:
            return state;
    }
};

export const initialAdminState = {
    isAdminLoggedIn: false,
    adminUser: null,
    adminToken: null,
    adminLoading: false,
    adminError: null,
};