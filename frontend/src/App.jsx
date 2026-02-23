import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import PostJob from "./pages/JobPostPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import HRDashboard from "./pages/HRDashboard.jsx";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HRDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/job" element={<PostJob />} />
    </Routes>
  );
}

export default App;
