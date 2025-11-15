import React, { useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.jpg';
import search_icon from '../../assets/search_icon.jpg';
import bell_icon from '../../assets/bell_icon.png';
import profile from '../../assets/profile.webp';
import caret from '../../assets/caret.jpg';
import side_bar from '../../assets/side_bar.png';  
import close_icon from '../../assets/close_icon.png'; 

const Navbar = ({ onLogout }) => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleSidebar = () => setShowSidebar(!showSidebar);
  const toggleDropdown = () => setShowDropdown(!showDropdown);

  return (
    <>
      <div className="navbar">
        <div className="navbar-left">
          <img src={logo} alt="logo" className="logo" />

          <ul className="nav-links">
            <li>Home</li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>New & Popular</li>
            <li>My List</li>
            <li>Browse by Language</li>
          </ul>
        </div>

        <div className="navbar-right">
          <img src={search_icon} alt="search" className="icons" />
          <p>Children</p>
          <  img src={bell_icon} alt="bell"  className="icons" />
          <div className="profile-container" onClick={toggleDropdown}>
            <img src={profile} alt="profile" className="profile" />
            <img src={caret} alt="caret" className="caret" />

            {showDropdown && (
              <div className="dropdown">
                <p onClick={onLogout} className="signout">Sign Out</p>
              </div>
            )}
          </div>

          <img
            src={side_bar}
            alt="menu"
            className="menu-icon"
            onClick={toggleSidebar}
          />
        </div>
      </div>

      <div className={`sidebar ${showSidebar ? 'show' : ''}`}>
        <div className="sidebar-header">
          <img src={logo} alt="logo" className="sidebar-logo" />
          <img
            src={close_icon}
            alt="close"
            className="close-icon"
            onClick={toggleSidebar}
          />
        </div>

        <ul>
          <li onClick={toggleSidebar}>Home</li>
          <li onClick={toggleSidebar}>TV Shows</li>
          <li onClick={toggleSidebar}>Movies</li>
          <li onClick={toggleSidebar}>New & Popular</li>
          <li onClick={toggleSidebar}>My List</li>
          <li onClick={toggleSidebar}>Browse by Language</li>
        </ul>

        <p className="signout" onClick={() => { onLogout(); toggleSidebar(); }}>Sign Out</p>
      </div>
    </>
  );
};

export default Navbar;
