
// import { NavLink } from "react-router-dom";
// import {
//   FiHome,
//   FiUser,
//   FiDroplet,
//   FiFileText,
//   FiAlertCircle,
//   FiLogOut,
// } from "react-icons/fi";

// export default function Sidebar({ mobileOpen, closeMobile }) {
//   return (
//     <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
//       <h2>Smart Meter</h2>

//       <NavLink
//         to="/"
//         end
//         className={({ isActive }) =>
//           `menu-item ${isActive ? "active" : ""}`
//         }
//         onClick={closeMobile}
//       >
//         <FiHome className="menu-icon" />
//         Dashboard
//       </NavLink>

//       <NavLink
//         to="/profile"
//         className={({ isActive }) =>
//           `menu-item ${isActive ? "active" : ""}`
//         }
//         onClick={closeMobile}
//       >
//         <FiUser className="menu-icon" />
//         Profile
//       </NavLink>

//       <NavLink
//         to="/water-usage"
//         className={({ isActive }) =>
//           `menu-item ${isActive ? "active" : ""}`
//         }
//         onClick={closeMobile}
//       >
//         <FiDroplet className="menu-icon" />
//         Water Usage
//       </NavLink>

//       <NavLink
//         to="/bills"
//         className={({ isActive }) =>
//           `menu-item ${isActive ? "active" : ""}`
//         }
//         onClick={closeMobile}
//       >
//         <FiFileText className="menu-icon" />
//         Bills & Payments
//       </NavLink>

//       <NavLink
//         to="/report"
//         className={({ isActive }) =>
//           `menu-item ${isActive ? "active" : ""}`
//         }
//         onClick={closeMobile}
//       >
//         <FiAlertCircle className="menu-icon" />
//         Report Issue
//       </NavLink>

//       <div className="logout">
//         <FiLogOut className="menu-icon" />
//         Sign Out
//       </div>
//     </aside>
//   );
// }

import { NavLink, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiUser,
  FiDroplet,
  FiFileText,
  FiAlertCircle,
  FiLogOut,
} from "react-icons/fi";

export default function Sidebar({ mobileOpen, closeMobile }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 🔐 clear login session
    localStorage.removeItem("isLoggedIn");

    // 📱 close mobile sidebar if open
    if (closeMobile) closeMobile();

    // 🚀 redirect to login
    navigate("/login", { replace: true });
  };

  return (
    <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
      <h2>Smart Meter</h2>

      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }
        onClick={closeMobile}
      >
        <FiHome className="menu-icon" />
        Dashboard
      </NavLink>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }
        onClick={closeMobile}
      >
        <FiUser className="menu-icon" />
        Profile
      </NavLink>

      <NavLink
        to="/water-usage"
        className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }
        onClick={closeMobile}
      >
        <FiDroplet className="menu-icon" />
        Water Usage
      </NavLink>

      <NavLink
        to="/bills"
        className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }
        onClick={closeMobile}
      >
        <FiFileText className="menu-icon" />
        Bills & Payments
      </NavLink>

      <NavLink
        to="/report"
        className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }
        onClick={closeMobile}
      >
        <FiAlertCircle className="menu-icon" />
        Report Issue
      </NavLink>

      {/* 🔴 LOGOUT */}
      <div className="logout" onClick={handleLogout}>
        <FiLogOut className="menu-icon" />
        Sign Out
      </div>
    </aside>
  );
}
