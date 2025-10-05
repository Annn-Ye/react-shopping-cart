// src/context/CartContext.jsx
import React, { createContext, useReducer, useContext } from 'react';
import { initialState } from '../data/initialData';
import { cartReducer } from './cartReducer';

// 1. 创建 Context
export const CartContext = createContext(initialState);

// 2. 创建 Provider 组件
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // 方便在组件中调用的操作函数
  const addToCart = (product) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: product, // payload 包含 product.id
    });
  };

  const removeFromCart = (productId) => {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: { id: productId },
    });
  };

  // 新增：更新商品数量的函数
  const updateQuantity = (productId, change) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id: productId, change }, // change 可以是 +1 或 -1
    });
  };

   // 新增：清空购物车的函数
  const clearCart = () => {
    // 获取当前订单快照 (在清空之前)
    const orderSnapshot = {
        orderId: `ORD-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        items: state.cartItems,
        // 这里需要计算总价，但为了简洁，我们假设总价已在其他地方计算
        // 实际应用中，订单总价应该由后端计算
        total: state.cartItems.reduce((total, item) => {
            const product = state.products.find(p => p.id === item.productId);
            return total + (product ? product.price * item.quantity : 0);
        }, 0)
    };
    
    dispatch({ type: 'CLEAR_CART' });
    
    return orderSnapshot; // 返回订单快照
};

// 新增：添加评论的函数
  const addReview = (review) => {
    dispatch({
      type: 'ADD_REVIEW',
      payload: { 
        ...review, 
        id: Date.now(), // 模拟生成唯一ID
      },
    });
  };

  // 管理函数 1: 添加商品 (模拟后端生成 ID)
  const addProduct = (newProduct) => {
    dispatch({
      type: 'ADD_PRODUCT',
      payload: { 
        ...newProduct, 
        id: Date.now() + Math.random(), // 模拟一个唯一的 ID
        inventory: Number(newProduct.inventory), // 确保库存是数字
      },
    });
  };

  // 管理函数 2: 更新商品
  const updateProduct = (updatedFields) => {
    dispatch({
      type: 'UPDATE_PRODUCT',
      payload: updatedFields,
    });
  };

  // 管理函数 3: 删除商品
  const deleteProduct = (productId) => {
    dispatch({
      type: 'DELETE_PRODUCT',
      payload: { id: productId },
    });
  };


  const contextValue = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart, 
    addReview, // 暴露新的方法
    addProduct, // 暴露管理方法
    updateProduct,
    deleteProduct,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

// 3. 创建自定义 Hook 方便使用
export const useCart = () => {
  return useContext(CartContext);
};