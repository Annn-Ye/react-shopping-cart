// src/components/PaymentSimulation.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // 导入 AuthContext


const PaymentSimulation = () => {
    const { clearCart } = useCart();
    const { isLoggedIn, recordPurchaseHistory } = useAuth(); // 引入 auth context
    const navigate = useNavigate();

    const handleSimulatePayment = (success) => {
        if (success) {
            // 1. 清空购物车，并获取订单快照
            const order = clearCart(); 
            
            // 2. 如果用户已登录，记录购买历史
            if (isLoggedIn) {
                recordPurchaseHistory(order);
            }
            
            alert('支付成功！感谢您的购买。');
            navigate('/purchase-success'); 
        } else {
            alert('支付失败，请重试！');
        }
    };

    return (
        <div style={styles.container}>
            <h2>支付模拟界面</h2>
            <p>在这里，我们会集成真实的支付网关（如 Stripe 或 Alipay）。</p>
            <p>目前我们模拟支付成功或失败的场景。</p>

            <div style={styles.buttonGroup}>
                <button 
                    onClick={() => handleSimulatePayment(true)}
                    style={{ ...styles.payButton, backgroundColor: '#28a745' }}
                >
                    模拟 **支付成功**
                </button>
                <button 
                    onClick={() => handleSimulatePayment(false)}
                    style={{ ...styles.payButton, backgroundColor: '#dc3545' }}
                >
                    模拟 **支付失败**
                </button>
            </div>
            <button 
                onClick={() => navigate('/cart')}
                style={styles.backButton}
            >
                返回购物车
            </button>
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

export default PaymentSimulation
