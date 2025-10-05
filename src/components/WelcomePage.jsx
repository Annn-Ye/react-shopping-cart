// src/components/WelcomePage.jsx (Updated with English Text)
import React from 'react';
import { Link } from 'react-router-dom';

const WelcomePage = () => {
  return (
    <div style={styles.container}>
      <h1>Welcome to Our E-commerce Store!</h1>
      <p style={styles.tagline}>
        Discover the best products and enjoy a seamless shopping experience.
      </p>
      
      <Link to="/app" style={styles.shopButton}>
        Start Shopping Now &rarr;
      </Link>
      
      <div style={styles.footer}>
          <p>Note: This is the front-end demonstration for a full-stack project.</p>
          <p>For **Admin Login**, please visit <Link to="/admin/login" style={styles.adminLink}>/admin/login</Link> (Username: admin, Password: 123456)</p>
      </div>
    </div>
  );
};

const styles = {
    container: {
        textAlign: 'center',
        padding: '100px 20px',
        maxWidth: '800px',
        margin: '0 auto',
    },
    tagline: {
        fontSize: '1.2em',
        color: '#666',
        margin: '20px 0 40px',
    },
    shopButton: {
        display: 'inline-block',
        padding: '15px 30px',
        backgroundColor: '#007bff',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '5px',
        fontSize: '1.1em',
        fontWeight: 'bold',
        transition: 'background-color 0.3s',
    },
    footer: {
        marginTop: '80px',
        paddingTop: '20px',
        borderTop: '1px solid #eee',
        fontSize: '0.9em',
        color: '#999',
    },
    adminLink: {
        color: '#007bff',
        textDecoration: 'underline',
    }
};

export default WelcomePage;