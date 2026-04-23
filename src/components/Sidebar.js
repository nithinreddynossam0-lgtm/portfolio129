import React from 'react';
import profilePic from '../assets/profile.jpg';


function Sidebar() {
  return (
    <div className="sidebar">
      <img
        src={profilePic}
        alt="profile"
        className="profile-img"
      />

      <h1>NOOSAM NITHIN REDDY</h1>

      <p>Phone: 9346458343</p>
      <p>Personal Email: nithinreddynossam0@gmail.com</p>
      <p>College Email: se23ucse129@mahindrauniversity.edu.in</p>

      <a
        href="https://github.com/nithinreddynossam0-lgtm"
        target="_blank"
        rel="noreferrer"
        className="sidebar-btn"
      >
        GitHub Profile
      </a>
    </div>
  );
}

export default Sidebar;