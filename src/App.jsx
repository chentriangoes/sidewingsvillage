import React from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Work from "./pages/Work";
import Project from "./pages/Project";
import CV from "./pages/CV";
import Contact from "./pages/Contact";
import Landing from "./pages/Landing";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page for https://chentriangoes.github.io/yitsun_chen/  */}
        <Route path="/yitsun_chen" element={<MainLayout showHeader={false} showFooter={false}><Landing /></MainLayout>} />        
        {/* Landing page for https://chentriangoes.github.io/  */}
        <Route path="/" element={<MainLayout showHeader={false} showFooter={false}><Landing /></MainLayout>} />
        
        {/* Route for Home.jsx */}
        <Route path="/home" element={<MainLayout showFooter={false}><Home /></MainLayout>} />
        <Route path="/work" element={<MainLayout><Work /></MainLayout>} />
        <Route path="/coding" element={<MainLayout><Project /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
        <Route path="/CV" element={<MainLayout><CV /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;