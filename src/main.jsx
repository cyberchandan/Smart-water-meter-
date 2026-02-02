import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

/* ✅ AUTO LOGIN (frontend demo purpose) */
if (!localStorage.getItem("isLoggedIn")) {
  localStorage.setItem("isLoggedIn", "true");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
