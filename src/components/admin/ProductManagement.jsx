// src/components/admin/ProductManagement.jsx
import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';

const ProductManagement = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useCart();
    
    // 状态用于表单
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEdit = (product) => {
        setIsEditing(true);
        setFormData({ ...product }); // 加载现有数据到表单
    };

    const handleDelete = (id) => {
        if (window.confirm('确定要删除这个商品吗？')) {
            deleteProduct(id);
        }
    };

    const handleSave = (e) => {
        e.preventDefault();
        
        // 模拟库存更新为数字
        const payload = { ...formData, price: Number(formData.price), inventory: Number(formData.inventory) };

        if (isEditing) {
            updateProduct(payload);
        } else {
            addProduct(payload);
        }
        
        setIsEditing(false);
        setFormData({});
    };
    
    const handleCancel = () => {
        setIsEditing(false);
        setFormData({});
    };

    return (
        <div style={adminStyles.container}>
            <h3>{isEditing ? `编辑商品: ${formData.name}` : '添加新商品'}</h3>
            
            <form onSubmit={handleSave} style={adminStyles.form}>
                {/* ID (编辑时展示，新增时不需要) */}
                {isEditing && <input type="hidden" name="id" value={formData.id || ''} />}
                
                {['name', 'price', 'inventory', 'image'].map(field => (
                    <input
                        key={field}
                        type={field === 'price' || field === 'inventory' ? 'number' : 'text'}
                        name={field}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        value={formData[field] || ''}
                        onChange={handleFormChange}
                        required
                        style={adminStyles.input}
                    />
                ))}
                
                <div style={adminStyles.formButtons}>
                    <button type="submit" style={adminStyles.saveButton}>
                        {isEditing ? '保存修改' : '添加商品'}
                    </button>
                    {(isEditing || formData.name) && (
                        <button type="button" onClick={handleCancel} style={adminStyles.cancelButton}>
                            取消
                        </button>
                    )}
                </div>
            </form>
            
            <h3 style={{ marginTop: '30px' }}>商品列表 ({products.length} 个)</h3>
            <table style={adminStyles.table}>
                <thead>
                    <tr>
                        <th>ID</th><th>名称</th><th>价格</th><th>库存</th><th>操作</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>${p.price.toFixed(2)}</td>
                            <td>
                                <span style={{ color: p.inventory <= 5 ? 'red' : 'green' }}>
                                    {p.inventory}
                                </span>
                            </td>
                            <td style={adminStyles.actionCell}>
                                <button onClick={() => handleEdit(p)} style={adminStyles.editButton}>编辑</button>
                                <button onClick={() => handleDelete(p.id)} style={adminStyles.deleteButton}>删除</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

// Styles for ProductManagement.jsx

const adminStyles = {
    container: {
        padding: '10px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        marginBottom: '30px',
        border: '1px solid #ccc',
        padding: '20px',
        borderRadius: '8px',
    },
    input: {
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
    },
    formButtons: {
        display: 'flex',
        gap: '10px',
        marginTop: '10px',
    },
    saveButton: {
        padding: '10px 20px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    cancelButton: {
        padding: '10px 20px',
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
    },
    actionCell: {
        width: '150px',
    },
    tableHeader: {
        padding: '10px',
        borderBottom: '2px solid #333',
    },
    // 专用于 <td> 元素的样式
    tableData: {
        padding: '10px',
        borderBottom: '1px solid #eee',
    },
    editButton: {
        backgroundColor: '#ffc107',
        color: '#333',
        border: 'none',
        padding: '5px 10px',
        borderRadius: '3px',
        cursor: 'pointer',
        marginRight: '5px',
    },
    deleteButton: {
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        padding: '5px 10px',
        borderRadius: '3px',
        cursor: 'pointer',
    },
};

export default ProductManagement;