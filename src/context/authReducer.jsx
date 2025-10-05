// src/context/authReducer.js

export const authReducer = (state, action) => {
    switch (action.type) {
        case 'AUTH_START':
            return {
                ...state,
                isLoading: true,
                error: null,
            };
        
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                isLoggedIn: true,
                user: action.payload.user,
                token: action.payload.token,
                isLoading: false,
                error: null,
            };
        
        case 'LOGOUT':
            return {
                ...state,
                isLoggedIn: false,
                user: null,
                token: null,
                isLoading: false,
                error: null,
            };
        
        case 'AUTH_FAILURE':
            return {
                ...state,
                isLoading: false,
                error: action.payload.error,
            };

        case 'SET_HISTORY': // 用于加载购买历史
            return {
                ...state,
                purchaseHistory: action.payload,
            };

        case 'ADD_TO_HISTORY':
            return {
                ...state,
                // 将新订单放在历史记录最前面
                purchaseHistory: [action.payload, ...state.purchaseHistory], 
            };
            
        default:
            return state;
    }
};