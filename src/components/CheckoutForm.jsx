// src/components/CheckoutForm.jsx
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CheckoutForm = () => {
    const { cartItems, products } = useCart();
    const navigate = useNavigate();
    
    // 计算总价 (与 ShoppingCart 中的计算逻辑相同)
    const cartTotal = cartItems.reduce((total, item) => {
        const product = products.find(p => p.id === item.productId);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        zip: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // 1. 验证 (省略复杂的验证)
        if (Object.values(formData).some(val => val === '')) {
            alert('请填写所有配送信息。');
            return;
        }

        // 2. 模拟订单创建（这里本应是 API 调用）
        console.log('订单信息:', { items: cartItems, shipping: formData, total: cartTotal });
        
        // 3. 导航到支付模拟页面
        navigate('/payment-simulation'); 
    };

    if (cartItems.length === 0) {
        return <p>购物车是空的，请先添加商品。</p>;
    }

    return (
        <div style={styles.container}>
            <h2>结算信息</h2>
            <p style={styles.totalSummary}>订单总额: <span style={styles.totalAmount}>${cartTotal.toFixed(2)}</span></p>

            <form onSubmit={handleSubmit} style={styles.form}>
                <h3>配送地址</h3>
                {['name', 'address', 'city', 'zip'].map(field => (
                    <input
                        key={field}
                        type="text"
                        name={field}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        value={formData[field]}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />
                ))}
                
                <button type="submit" style={styles.submitButton}>
                    确认地址，前往支付
                </button>
            </form>
        </div>
    );
};

// Styles for CheckoutForm.jsx and PaymentSimulation.jsx

const styles = {
    container: {
        maxWidth: '600px',
        margin: '40px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    totalSummary: {
        fontSize: '1.2em',
        padding: '10px 0',
        borderBottom: '1px solid #eee',
        marginBottom: '20px',
    },
    totalAmount: {
        fontWeight: 'bold',
        color: '#E91E63',
        marginLeft: '10px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
    },
    input: {
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        fontSize: '1em',
    },
    submitButton: {
        padding: '12px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '1.1em',
        marginTop: '10px',
    },
    buttonGroup: {
        display: 'flex',
        gap: '20px',
        marginTop: '20px',
        justifyContent: 'center',
    },
    payButton: {
        padding: '15px 30px',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    backButton: {
        display: 'block',
        width: '100%',
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    }
};

export default CheckoutForm
