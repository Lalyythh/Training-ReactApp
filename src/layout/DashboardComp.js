import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const DashboardComp = () => {
  return (
    <div className="dashboard-container">
      <div className="card border-primary">
        {/* Header Section */}
        <div className="card-header border-primary">
          <h2>Dashboard</h2>
        </div>

        {/* Navigation Buttons */}
        <div className="dashboard-navigation">
          <Link to="myimages">
            <button className="btn btn-primary">My Images</button>
          </Link>
          <Link to="datalist">
            <button className="btn btn-primary">Data List</button>
          </Link>
          <Link to="addproduct">
            <button className="btn btn-primary">Add Product</button>
          </Link>
          <Link to="update">
            <button className="btn btn-primary">Update Product</button>
          </Link>
          <Link to="productdetail">
            <button className="btn btn-primary">Product Detail</button>
          </Link>
          <Link to="formval">
            <button className="btn btn-primary">Form Validation</button>
          </Link>
          <Link to="virtualDOM">
            <button className="btn btn-primary">Virtual DOM</button>
          </Link>
        </div>

        {/* Body Section */}
        <div className="card-body border-primary">
          <Outlet /> {/* Render child routes here */}
        </div>

        {/* Footer Section */}
        <div className="card-footer border-primary">
          <p>Dashboard Footer</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardComp;