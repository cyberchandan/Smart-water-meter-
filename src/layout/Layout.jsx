import { useState } from "react";

export default function Layout({ sidebar, navbar, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {mobileOpen && <div className="overlay" onClick={() => setMobileOpen(false)} />}

      {sidebar &&
        sidebar.type({
          mobileOpen,
          closeMobile: () => setMobileOpen(false),
        })}

      <div className="layout-content">
        {navbar &&
          navbar.type({
            toggleSidebar: () => setMobileOpen(!mobileOpen),
          })}

        {children}
      </div>
    </>
  );
}
