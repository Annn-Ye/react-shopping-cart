// src/components/ProductDetails.jsx
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ReviewSection from './ReviewSection'; // 导入评论组件

const ProductDetails = () => {
  // 1. 获取 URL 中的 productId
  const { productId } = useParams();
  const id = Number(productId);
  
  // 2. 从 Context 中获取数据和操作方法
  const { products, addToCart, cartItems } = useCart();
  
  // 查找商品详情
  const product = products.find(p => p.id === id);

  // 如果商品不存在，导航到首页或显示 404
  if (!product) {
    return <Navigate to="/" replace />; 
  }

  // 检查库存
  const isOutOfStock = product.inventory <= 0;
  
  // 获取购物车中该商品的当前数量
  const cartItem = cartItems.find(item => item.productId === id);
  const currentQuantityInCart = cartItem ? cartItem.quantity : 0;
  const canAddToCart = product.inventory > currentQuantityInCart;


  const handleAddToCart = () => {
      if (canAddToCart) {
          addToCart(product);
      } else {
          alert('库存不足，无法添加更多！');
      }
  };


  return (
    <div style={detailStyles.container}>
      <div style={detailStyles.productInfo}>
        <div style={detailStyles.imageArea}>
            <img src={`/images/${product.image}`} alt={product.name} style={detailStyles.image} />
        </div>
        
        <div style={detailStyles.detailsArea}>
          <h1>{product.name}</h1>
          <p style={detailStyles.price}>${product.price.toFixed(2)}</p>
          <p style={detailStyles.inventory}>库存: <span style={{ color: isOutOfStock ? 'red' : 'green' }}>{product.inventory}</span></p>
          
          <p style={detailStyles.description}>
            这是一段关于 **{product.name}** 的详细描述。
            它拥有出色的质量和独一无二的设计，是您不容错过的选择。
          </p>

          <button 
            onClick={handleAddToCart}
            disabled={isOutOfStock || !canAddToCart}
            style={{ 
                ...detailStyles.button, 
                backgroundColor: isOutOfStock || !canAddToCart ? '#aaa' : '#007bff' 
            }}
          >
            {isOutOfStock ? '已售罄' : (currentQuantityInCart > 0 ? `再添加一件 (已在购物车 ${currentQuantityInCart} 件)` : '添加到购物车')}
          </button>
        </div>
      </div>
      
      {/* 整合评论区 */}
      <div style={detailStyles.reviewArea}>
        <ReviewSection productId={id} />
      </div>
    </div>
  );
};

// Styles for ProductDetails.jsx
const detailStyles = {
    container: {
        maxWidth: '1000px',
        margin: '40px auto',
        padding: '20px',
    },
    productInfo: {
        display: 'flex',
        gap: '40px',
        paddingBottom: '30px',
        borderBottom: '1px solid #eee',
    },
    imageArea: {
        flex: 1,
    },
    image: {
        width: '100%',
        maxHeight: '500px',
        objectFit: 'contain',
        borderRadius: '8px',
        border: '1px solid #f0f0f0',
    },
    detailsArea: {
        flex: 1.5,
    },
    price: {
        fontSize: '2.5em',
        color: '#E91E63',
        fontWeight: 'bold',
        margin: '10px 0',
    },
    inventory: {
        fontSize: '1.1em',
        marginBottom: '20px',
    },
    description: {
        fontSize: '1em',
        lineHeight: '1.6',
        color: '#555',
        marginBottom: '30px',
    },
    button: {
        padding: '15px 30px',
        border: 'none',
        borderRadius: '5px',
        color: 'white',
        cursor: 'pointer',
        fontSize: '1.1em',
        fontWeight: 'bold',
        marginTop: '10px',
    },
    reviewArea: {
        marginTop: '30px',
        paddingTop: '20px',
    }
};

export default ProductDetails;
