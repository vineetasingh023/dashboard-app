import React from "react";
import {
  Search,
  Bell,
  Plus,
  RotateCcw,
  MoreHorizontal,
  ChevronDown,
} from "lucide-react";

const Header = ({ onAddWidget }) => {
  return (
    <div className="header">
      {/* Top navigation bar */}
      <div className="nav-bar">
        <div className="nav-left">
          <span className="breadcrumb">Home &gt; Dashboard v2</span>
        </div>
        <div className="nav-center">
          <div className="search-container">
            <Search className="search-icon" size={16} />
            <input
              type="text"
              placeholder="Search anything..."
              className="search-input"
            />
          </div>
        </div>
        <div className="nav-right">
          <Bell className="notification-icon" size={20} />
        </div>
      </div>

      {/* Dashboard header */}
      <div className="dashboard-header">
        <div className="dashboard-left">
          <h1 className="dashboard-title">CNAPP Dashboard</h1>
        </div>
        <div className="dashboard-right">
          <button className="add-widget-btn" onClick={onAddWidget}>
            <Plus size={16} />
            Add Widget
          </button>
          <button className="refresh-btn">
            <RotateCcw size={16} />
          </button>
          <button className="menu-btn">
            <MoreHorizontal size={16} />
          </button>
          <div className="time-dropdown">
            <span>Last 2 days</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
