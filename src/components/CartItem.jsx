// src/components/CartItem.jsx
import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item, productDetails }) => {
  // 引入新的 updateQuantity 方法
  const { removeFromCart, updateQuantity } = useCart(); 
  
  if (!productDetails) {
    return <div>商品信息缺失</div>;
  }

  const { name, price } = productDetails;
  const itemTotal = price * item.quantity;
  
  // 检查是否还有库存
  const canIncrease = productDetails.inventory > item.quantity;
  
  // 处理减少数量：如果数量减到 0，则执行移除操作
  const handleDecrease = () => {
    if (item.quantity === 1) {
      removeFromCart(item.productId);
    } else {
      updateQuantity(item.productId, -1);
    }
  };

  return (
    <div style={styles.itemContainer}>
      <div style={styles.itemInfo}>
        <span style={styles.itemName}>{name}</span>
        {/* 新增数量操作区域 */}
        <div style={styles.quantityControl}>
          <button 
            onClick={handleDecrease}
            style={{ ...styles.qtyButton, backgroundColor: '#f0ad4e' }}
          >
            -
          </button>
          <span style={styles.quantity}>{item.quantity}</span>
          <button 
            onClick={() => updateQuantity(item.productId, 1)}
            disabled={!canIncrease} // 禁用，如果库存不足
            style={{ ...styles.qtyButton, backgroundColor: '#5cb85c', cursor: canIncrease ? 'pointer' : 'not-allowed' }}
          >
            +
          </button>
        </div>
      </div>
      
      <div style={styles.itemActions}>
        <span style={styles.itemTotal}>${itemTotal.toFixed(2)}</span>
        <button 
          onClick={() => removeFromCart(item.productId)}
          style={styles.removeButton}
        >
          移除
        </button>
      </div>
    </div>
  );
};


const styles = {
    itemContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 0',
        borderBottom: '1px dotted #eee',
    },
    itemInfo: {
        display: 'flex',
        flexDirection: 'column',
    },
    itemName: {
        fontWeight: 'bold',
        marginBottom: '4px',
    },
    itemPrice: {
        fontSize: '0.9em',
        color: '#666',
    },
    itemActions: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    itemTotal: {
        fontWeight: 'bold',
        color: '#E91E63',
    },
    removeButton: {
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        padding: '5px 10px',
        cursor: 'pointer',
        fontSize: '0.8em',
    },
    // 新增数量控制样式
    quantityControl: {
        display: 'flex',
        alignItems: 'center',
        marginTop: '8px',
    },
    qtyButton: {
        width: '30px',
        height: '30px',
        border: 'none',
        borderRadius: '4px',
        color: 'white',
        fontWeight: 'bold',
        cursor: 'pointer',
        fontSize: '1em',
        lineHeight: '1',
    },
    quantity: {
        padding: '0 10px',
        fontSize: '1em',
        minWidth: '20px',
        textAlign: 'center',
    },
};

export default CartItem;