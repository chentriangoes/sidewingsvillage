import React from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Landing from "./pages/Landing";
import GOODayMITE from "./pages/GOODayMITE";
import EYESonLIFE from "./pages/EYESonLIFE";
import CODEisLINK from "./pages/CODEisLINK";
import HEARmeTALK from "./pages/HEARmeTALK";
import KEEPtwRICH from "./pages/KEEPtwRICH";
import OPENtoWORK from "./pages/OPENtoWORK";
import MOREDrCHEN from "./pages/MOREDrCHEN";
import STARinASIA from "./pages/STARinASIA";
import BLOWurMIND from './pages/BLOWurMIND';
import HOMOsaPIEN from './pages/HOMOsaPIEN';
import GIVExiFIST from './pages/GIVExiFIST';
import JUMPtoNEXT from './pages/JUMPtoNEXT';
import TAKEitEASY from './pages/TAKEitEASY';
import ROOMofSELF from './pages/ROOMofSELF';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page for https://chentriangoes.github.io/sidewingsvillage/  */}
        <Route path="/sidewingsvillage" element={<MainLayout showHeader={false}><Landing /></MainLayout>} />        
        {/* Landing page for https://chentriangoes.github.io/  */}
        <Route path="/" element={<MainLayout showHeader={false}><Landing /></MainLayout>} />
        
        {/* Route for STARinASIA.jsx */}
        <Route path="/GOODayMITE" element={<MainLayout><GOODayMITE /></MainLayout>} />
        <Route path="/EYESonLIFE" element={<MainLayout><EYESonLIFE /></MainLayout>} />
        <Route path="/CODEisLINK" element={<MainLayout><CODEisLINK /></MainLayout>} />
        <Route path="/HEARmeTALK" element={<MainLayout><HEARmeTALK /></MainLayout>} />
        <Route path="/KEEPtwRICH" element={<MainLayout><KEEPtwRICH /></MainLayout>} />
        <Route path="/OPENtoWORK" element={<MainLayout><OPENtoWORK /></MainLayout>} />
        <Route path="/MOREDrCHEN" element={<MainLayout><MOREDrCHEN /></MainLayout>} />
        <Route path="/STARinASIA" element={<MainLayout><STARinASIA /></MainLayout>} />
        <Route path="/BLOWurMIND" element={<MainLayout><BLOWurMIND /></MainLayout>} />
        <Route path="/HOMOsaPIEN" element={<MainLayout><HOMOsaPIEN /></MainLayout>} />
        <Route path="/GIVExiFIST" element={<MainLayout><GIVExiFIST /></MainLayout>} />
        <Route path="/JUMPtoNEXT" element={<MainLayout><JUMPtoNEXT /></MainLayout>} />
        <Route path="/TAKEitEASY" element={<MainLayout><TAKEitEASY /></MainLayout>} />
        <Route path="/ROOMofSELF" element={<MainLayout><ROOMofSELF /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;