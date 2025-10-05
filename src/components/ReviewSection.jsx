// src/components/ReviewSection.jsx
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ReviewSection = ({ productId }) => {
    const { reviews, addReview } = useCart();
    const { isLoggedIn, user } = useAuth();
    
    // 过滤出当前商品的评论
    const productReviews = reviews.filter(r => r.productId === productId);

    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');

    // 计算平均分
    const totalRating = productReviews.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = productReviews.length > 0 ? (totalRating / productReviews.length).toFixed(1) : 'N/A';

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isLoggedIn) {
            alert('请先登录才能提交评论！');
            return;
        }

        const newReview = {
            productId,
            userId: user.id,
            userName: user.name,
            rating: Number(rating),
            comment,
        };
        
        addReview(newReview);
        setComment(''); // 提交后清空输入框
    };
    
    // 星星渲染函数 (简化版)
    const renderStars = (score) => '⭐'.repeat(Math.round(score));

    return (
        <div style={styles.container}>
            <h4 style={styles.header}>
                商品评论 ({productReviews.length}) - 评分: {averageRating} {renderStars(averageRating)}
            </h4>
            
            {/* 评论列表 */}
            <div style={styles.reviewList}>
                {productReviews.map(r => (
                    <div key={r.id} style={styles.reviewItem}>
                        <p style={styles.reviewMeta}>
                            <strong>{r.userName}</strong> ({renderStars(r.rating)})
                        </p>
                        <p style={styles.reviewComment}>{r.comment}</p>
                    </div>
                ))}
            </div>

            {/* 提交评论表单 */}
            <h4 style={{ marginTop: '20px' }}>{isLoggedIn ? '留下您的评论' : '登录后即可评论'}</h4>
            {isLoggedIn && (
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>评分:</label>
                        <select 
                            value={rating} 
                            onChange={(e) => setRating(e.target.value)}
                            style={styles.ratingSelect}
                        >
                            {[5, 4, 3, 2, 1].map(num => <option key={num} value={num}>{num} {renderStars(num)}</option>)}
                        </select>
                    </div>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="写下您的评论..."
                        rows="3"
                        required
                        style={styles.textarea}
                    ></textarea>
                    <button type="submit" style={styles.submitButton}>提交评论</button>
                </form>
            )}
        </div>
    );
};

// Styles for ReviewSection.jsx
const styles = {
    container: {
        marginTop: '15px',
        paddingTop: '15px',
        borderTop: '1px solid #eee',
    },
    header: {
        fontSize: '1em',
        marginBottom: '10px',
        color: '#333',
    },
    reviewList: {
        maxHeight: '200px', // 设置最大高度并允许滚动
        overflowY: 'auto',
        border: '1px solid #f0f0f0',
        padding: '10px',
        borderRadius: '4px',
        backgroundColor: '#fafafa',
    },
    reviewItem: {
        borderBottom: '1px dotted #ccc',
        padding: '5px 0',
        marginBottom: '5px',
    },
    reviewMeta: {
        fontSize: '0.9em',
        fontWeight: 'bold',
        color: '#007bff',
        marginBottom: '2px',
    },
    reviewComment: {
        fontSize: '0.9em',
        color: '#555',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        marginTop: '10px',
    },
    ratingSelect: {
        marginLeft: '10px',
        padding: '5px',
        borderRadius: '4px',
    },
    textarea: {
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        resize: 'none',
    },
    submitButton: {
        padding: '8px',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    divider: {
        border: '0',
        borderTop: '1px solid #f0f0f0',
        margin: '15px 0',
    }
};

export default ReviewSection;