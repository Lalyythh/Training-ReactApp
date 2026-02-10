import React from "react";
import { Link } from "react-router-dom";

const StartingPage = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      {/* Tasks Section */}
      <div>
        <h2>Tasks</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
          <Link to="/tasks/task1">
            <button className="btn btn-primary btn-sm">Task 1</button>
          </Link>
          <Link to="/tasks/task2">
            <button className="btn btn-primary btn-sm">Task 2</button>
          </Link>
          <Link to="/tasks/task3">
            <button className="btn btn-primary btn-sm">Task 3</button>
          </Link>
          <Link to="/tasks/task4">
            <button className="btn btn-primary btn-sm">Task 4</button>
          </Link>
          <Link to="/tasks/task5">
            <button className="btn btn-primary btn-sm">Task 5</button>
          </Link>
        </div>
      </div>

      {/* Dashboard Section */}
      <div style={{ marginTop: "20px" }}>
        <Link to="/dashboard">
          <button className="btn btn-success btn-sm">Go to Dashboard</button>
        </Link>
      </div>
    </div>
  );
};

export default StartingPage;