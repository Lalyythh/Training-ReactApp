import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUser, clearUser } from '../Redux/actions/userActions';
import { Outlet } from 'react-router-dom';
import NAvComp from './NAvComp';

const DashboardComp = () => {
  const user = useSelector((state) => state.user.user); // Access user from Redux state
  const dispatch = useDispatch();

  const handleLogin = () => {
    const userData = { name: 'Lalith Kishore', email: 'lalith.kishore@changepond.com' };
    dispatch(setUser(userData)); // Set user data
  };

  const handleLogout = () => {
    dispatch(clearUser()); // Clear user data
  };

  return (
    <div className="dashboard-container">
      <div className="card border-primary">
        {/* Header Section */}
        <div className="card-header border-primary">
          <NAvComp />
        </div>

        {/* Body Section */}
        <div className="card-body border-primary">
          {user ? (
            <div>
              <h2>Welcome, {user.name}</h2>
              <p>Email: {user.email}</p>
              <button onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <div>
              <h2>Please log in</h2>
              <button onClick={handleLogin}>Login</button>
            </div>
          )}
          <Outlet />
        </div>

        {/* Footer Section */}
        <div className="card-footer border-primary">
          <p>© 2023 Dashboard Footer</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardComp;