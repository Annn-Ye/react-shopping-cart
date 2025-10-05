// src/components/ShoppingCart.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import { useNavigate } from 'react-router-dom'; // 1. 导入 useNavigate


const ShoppingCart = () => {
  // 从全局 context 中获取购物车项和所有商品列表
  const { cartItems, products } = useCart();
  const navigate = useNavigate(); // 2. 调用 hook

  // 计算总价
  const cartTotal = cartItems.reduce((total, item) => {
    // 找到对应的商品详情
    const product = products.find(p => p.id === item.productId);
    
    if (product) {
      return total + (product.price * item.quantity);
    }
    return total;
  }, 0);

  return (
    <div>
      <h2>购物车 ({cartItems.length} 件)</h2>
      
      {cartItems.length === 0 ? (
        <p style={{ color: '#999' }}>您的购物车是空的。</p>
      ) : (
        <>
          <div style={styles.itemsList}>
            {cartItems.map(item => {
              // 找到商品详情，并传递给 CartItem
              const productDetails = products.find(p => p.id === item.productId);
              return (
                <CartItem 
                  key={item.productId} 
                  item={item} 
                  productDetails={productDetails} 
                />
              );
            })}
          </div>

          <div style={styles.summary}>
            <h3>总计:</h3>
            <span style={styles.totalAmount}>${cartTotal.toFixed(2)}</span>
          </div>
          
          <button 
                onClick={() => navigate('/checkout')} // 3. 使用 navigate
                disabled={cartItems.length === 0}
                style={{ 
                    ...styles.checkoutButton, 
                    backgroundColor: cartItems.length === 0 ? '#aaa' : '#007bff' 
                }}
                >
                去结算
          </button>
          
        </>
      )}
    </div>
  );
};

const styles = {
    itemsList: {
        marginBottom: '20px',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
    },
    summary: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 0',
        borderTop: '2px solid #333',
    },
    totalAmount: {
        fontSize: '1.5em',
        fontWeight: 'bold',
        color: '#E91E63',
    },
    checkoutButton: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '1.1em',
        marginTop: '10px',
    }
};

export default ShoppingCart;