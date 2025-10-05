// src/context/cartReducer.js

export const cartReducer = (state, action) => {
  switch (action.type) {
    // 动作类型 1: 添加/增加商品数量
    case 'ADD_TO_CART': {
      const productId = action.payload.id;
      // 检查商品是否已在购物车中
      const existingItem = state.cartItems.find(item => item.productId === productId);

      if (existingItem) {
        // 如果存在，增加数量
        return {
          ...state,
          cartItems: state.cartItems.map(item =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        // 如果不存在，添加新商品
        return {
          ...state,
          cartItems: [...state.cartItems, { productId, quantity: 1 }],
        };
      }
    }

    // 动作类型 2: 移除商品（当数量减至 0 时或直接移除）
    case 'REMOVE_FROM_CART': {
      return {
        ...state,
        cartItems: state.cartItems.filter(item => item.productId !== action.payload.id),
      };
    }

 // 新增动作类型 3: 更新商品数量
    case 'UPDATE_QUANTITY': {
      const { id, change } = action.payload;
      
      const newCartItems = state.cartItems
        .map(item => {
          if (item.productId === id) {
            // 计算新数量
            const newQuantity = item.quantity + change;
            
            // 确保数量不小于 1 (数量减到 0 的情况在外面处理，或者直接移除)
            if (newQuantity < 1) {
                return null; // 标记为移除，但我们通常在组件层处理
            }
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter(item => item !== null); // 移除标记为 null 的项 (如果数量减到了 0)

      return {
        ...state,
        cartItems: newCartItems.filter(item => item.quantity > 0), // 确保移除数量 <= 0 的商品
      };
    }

    // 新增动作类型 4: 清空购物车
    case 'CLEAR_CART':
      return {
        ...state,
        cartItems: [],
      };

      // 动作 5: 添加新商品
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload],
      };

    // 动作 6: 编辑/更新商品信息
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? { ...p, ...action.payload } : p
        ),
      };

    // 动作 7: 删除商品
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload.id),
      };
    
    case 'ADD_REVIEW':
    return {
      ...state,
      reviews: [...state.reviews, action.payload], // 将新评论添加到列表
    };

    default:
      return state;
  }
};