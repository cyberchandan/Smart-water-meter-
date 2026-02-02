import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import WaterUsage from "./components/WaterUsage";
import Bills from "./components/Bills";
import ReportIssue from "./components/ReportIssue";
import Login from "./pages/Login";
import ProtectedRoute from "./auth/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout sidebar={<Sidebar />} navbar={<Navbar />}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/water-usage" element={<WaterUsage />} />
                <Route path="/bills" element={<Bills />} />
                <Route path="/report" element={<ReportIssue />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
