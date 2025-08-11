import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./components/login";
import Register from "./components/Register";
import ProfileForm from "./components/ProfileForm";
import ProfilePreview from "./components/ProfilePreview";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <Router>
      <Routes>
        <Route path="/" element={token ? <Navigate to="/profile" /> : <Login setToken={setToken} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={token ? <ProfileForm token={token} /> : <Navigate to="/" />} />
        <Route path="/preview" element={token ? <ProfilePreview token={token} /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
