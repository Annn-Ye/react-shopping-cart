// src/App.jsx (使用 React Router)
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import CheckoutForm from './components/CheckoutForm';
import PaymentSimulation from './components/PaymentSimulation';
import { AuthProvider } from './context/AuthContext'; // 导入 AuthProvider
import UserStatus from './components/common/UserStatus'; // 导入状态组件
import Login from './components/auth/Login'; // 导入登录组件
import Register from './components/auth/Register';
import Profile from './components/auth/Profile';
import ProductDetails from './components/ProductDetails';
import AdminDashboard from './components/admin/AdminDashboard'; // 导入 Dashboard
import AdminRoute from './components/common/AdminRoute'; // 导入保护组件
import { AdminProvider } from './context/AdminContext';
import AdminLogin from './components/admin/AdminLogin'; 
import WelcomePage from './components/WelcomePage'; 

function App() {
  return (
    <AdminProvider> 
     <AuthProvider>
      <CartProvider>
        <Router>
          <header style={headerStyles.fixedHeader}>
            <nav>
              <Link to="/" style={navStyles.link}>首页</Link>
              <Link to="/app" style={navStyles.link}>商品浏览</Link>
              <Link to="/cart" style={navStyles.link}>购物车</Link>
            </nav>
            <UserStatus /> {/* 放置用户状态组件 */}
          </header>

          <div style={headerStyles.placeholder}></div>

          <div style={mainContentStyles.container}> 
            {/* 路由定义区域 */}
            <Routes>
              {/* 路径 /app 渲染 ProductList */}
              <Route path="/app" element={<ProductList />} />
              <Route path="/" element={<WelcomePage />} /> {/* 默认首页也显示商品列表 */}

              {/* 🌟 新增动态商品详情页路由 🌟 */}
              <Route path="/product/:productId" element={<ProductDetails />} />
              {/* 路径 /cart 渲染 ShoppingCart */}
              <Route path="/cart" element={<ShoppingCart />} />

              {/* 新增结算和支付模拟路由 */}
              <Route path="/checkout" element={<CheckoutForm />} />
              <Route path="/payment-simulation" element={<PaymentSimulation />} />

              {/* 可选：支付成功后的页面 */}
              <Route path="/purchase-success" element={<h1>购买成功！正在处理您的订单。</h1>} />
              <Route path="/login" element={<Login />} />

              {/* 新增用户认证和个人中心路由 */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} /> 

              {/* 🌟 管理员路由区域 🌟 */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminRoute />}>
              <Route index element={<AdminDashboard />} /> 
              </Route>
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  </AdminProvider>
  );
}


// 新增 Header 样式定义
const HEADER_HEIGHT = '60px'; // 定义一个固定的高度

const headerStyles = {
    fixedHeader: {
        // 固定属性
        position: 'fixed', 
        top: 0,
        left: 0, // 确保从最左边开始
        width: '100%',
        zIndex: 1000, 
        
        // 美化属性 (保持和之前类似的样式)
        height: HEADER_HEIGHT, 
        padding: '10px 0px', 
        backgroundColor: '#fff', // 必须设置背景色，否则内容会透上来
        borderBottom: '1px solid #ddd', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center'
    },
    // 占位符，用于将页面内容推到导航栏下方
    placeholder: {
        height: HEADER_HEIGHT,
    }
}

const navStyles = {
    link: {
        textDecoration: 'none',
        color: '#333',
        padding: '0 15px',
        fontWeight: '500',
    }
};

// 统一的样式对象，用于主内容区
const mainContentStyles = {
    container: {
        // 设置最大宽度，防止在大屏幕上内容过宽
        maxWidth: '1200px', 
        // 自动设置左右外边距，实现内容居中
        margin: '100px auto', 
        // 添加一些左右内边距，防止内容紧贴屏幕边缘
        padding: '0 20px', 
    }
};

export default App;