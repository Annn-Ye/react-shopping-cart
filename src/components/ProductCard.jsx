// src/components/ProductCard.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import ReviewSection from './ReviewSection'; // 导入评论组件
import { Link } from 'react-router-dom'; // 导入 Link

const ProductCard = ({ product }) => {
  
  

   return (
    // 使用 Link 包裹整个卡片，导航到动态路由 /product/:id
    <Link to={`/product/${product.id}`} style={styles.cardLink}>
      <div style={styles.card}>
        <img src={`/images/${product.image}`} alt={product.name} style={styles.image} />
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
        <p style={styles.inventory}>库存: {product.inventory}</p>
        
        {/* 移除添加到购物车按钮 */}
      </div>
    </Link>
  );
};

// 简单的内部样式
const styles = {
  cardLink: { // Link 默认是行内元素，我们让它像块级元素一样显示
      textDecoration: 'none',
      color: 'inherit',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    width: '300px',
    boxShadow: '2px 2px 5px rgba(0,0,0,0.1)',
    textAlign: 'center',
    backgroundColor: '#fff',
    height: '100%', // 确保高度一致
    transition: 'transform 0.2s',
  },
  image: {
    width: '100%',
    height: 'auto',
    maxHeight: '200px',
    objectFit: 'cover',
    borderRadius: '4px',
    marginBottom: '10px',
  },
  name: {
    margin: '10px 0',
    fontSize: '1.2em',
    color: '#333',
  },
  price: {
    fontWeight: 'bold',
    color: '#E91E63',
    fontSize: '1.1em',
  },
  inventory: {
      fontSize: '0.9em',
      color: '#666',
      marginBottom: '15px',
  },
  button: {
    padding: '10px 15px',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    cursor: 'pointer',
    width: '100%',
    marginTop: '10px',
  },
};

export default ProductCard;