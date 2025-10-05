// src/data/initialData.js

export const initialProducts = [
  { id: 1, name: 'T-Shirt', price: 25.00, inventory: 10, image: 't-shirt.jpg' },
  { id: 2, name: 'Mug', price: 12.50, inventory: 5, image: 'mug.jpg' },
  { id: 3, name: 'Stickers', price: 5.00, inventory: 20, image: 'stickers.jpg' },
];

export const initialReviews = [
  { productId: 1, id: 101, userId: 1, userName: '用户A', rating: 5, comment: '这件T恤太棒了！React开发者必备！' },
  { productId: 1, id: 102, userId: 2, userName: '用户B', rating: 4, comment: '价格有点高，但质量不错。' },
  { productId: 3, id: 103, userId: 1, userName: '用户A', rating: 5, comment: 'CSS贴纸很酷，贴满了我的笔记本。' },
];

export const initialState = {
  products: initialProducts,
  // 购物车项只存储商品 ID 和数量
  cartItems: [], // 示例: [{ productId: 1, quantity: 2 }]
  // 其他状态，如 user: null, orders: [] 等，后续可以添加
  reviews: initialReviews, // 新增评论状态
};



export const initialUserState = {
    isLoggedIn: false,
    user: null, // 例如: { id: 1, name: 'John Doe', email: 'john@example.com' }
    token: null, // 模拟存储认证 token
    isLoading: false,
    error: null,
    purchaseHistory: [], // 用于存储用户订单 (要求 5)
};