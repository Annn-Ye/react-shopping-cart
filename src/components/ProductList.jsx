// src/components/ProductList.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import ProductCard from './ProductCard';

const ProductList = () => {
  // 从全局 context 中获取所有商品列表
  const { products } = useCart();

  return (
    <div>
      <h2>所有商品</h2>
      <div style={listStyles.container}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const listStyles = {
    container: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px', // 商品卡片之间的间距
        justifyContent: 'flex-start',
    }
};

export default ProductList;