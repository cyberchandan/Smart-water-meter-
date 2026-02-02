import "./Navbar.css";

export default function Navbar({ toggleSidebar }) {
  return (
    <div className="navbar">
      <button className="menu-btn" onClick={toggleSidebar}>
        ☰
      </button>

      <h1 className="app-title">
  Smart <span className="highlight">Water Meter</span> 
</h1>


      {/* USER INFO */}
      <div className="nav-user">
        <img
          src="/default-profile.png"
          alt="profile"
          className="nav-avatar"
        />
        <div className="nav-user-info">
          <strong>chandan kr. M S/O vishwanath mukhiya</strong>
          <span>
            High Consumer Category – <b className="active">Active</b>
          </span>
        </div>
      </div>
    </div>
  );
}
