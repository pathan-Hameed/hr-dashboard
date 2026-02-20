import React from 'react';
import { Routes, Route } from "react-router-dom";
import Apply from "./pages/Apply.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Apply />} />
    </Routes>
  );
}

export default App;