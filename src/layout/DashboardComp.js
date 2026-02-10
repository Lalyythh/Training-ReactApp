import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const DashboardComp = () => {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh',
  };

  const cardStyle = {
    width: '80%',
    maxWidth: '900px',
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
  };

  const headerStyle = {
    backgroundColor: '#007bff',
    color: '#ffffff',
    padding: '20px',
    textAlign: 'center',
    fontSize: '1.5rem',
    fontWeight: 'bold',
  };

  const navigationStyle = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    padding: '20px',
  };

  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#ffffff',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  };

  const buttonHoverStyle = {
    backgroundColor: '#0056b3',
  };

  const footerStyle = {
    backgroundColor: '#f1f1f1',
    padding: '10px',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: '#6c757d',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* Header Section */}
        <div style={headerStyle}>
          <h2>Dashboard</h2>
        </div>

        {/* Navigation Buttons */}
        <div style={navigationStyle}>
          <Link to="myimages">
            <button
              style={buttonStyle}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              My Images
            </button>
          </Link>
          <Link to="addproduct">
            <button
              style={buttonStyle}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              Add Product
            </button>
          </Link>
          {/*<Link to="update">
            <button
              style={buttonStyle}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              Update Product
            </button>
          </Link>*/}
          <Link to="productdetail">
            <button
              style={buttonStyle}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              Product Detail
            </button>
          </Link>
          <Link to="formval">
            <button
              style={buttonStyle}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              Form Validation
            </button>
          </Link>
          <Link to="virtualDOM">
            <button
              style={buttonStyle}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              Virtual DOM
            </button>
          </Link>
        </div>

        {/* Body Section */}
        <div className="card-body border-primary">
          <Outlet /> {/* Render child routes here */}
        </div>

        {/* Footer Section */}
        <div style={footerStyle}>
          <p>Dashboard Footer</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardComp;