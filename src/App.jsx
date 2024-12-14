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
import LIVEnoFEAR from "./pages/LIVEnoFEAR";
import BLOWurMIND from './pages/BLOWurMIND';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page for https://chentriangoes.github.io/yitsun_chen/  */}
        <Route path="/yitsun_chen" element={<MainLayout showFooter={false} showHeader={false}><Landing /></MainLayout>} />        
        {/* Landing page for https://chentriangoes.github.io/  */}
        <Route path="/" element={<MainLayout showFooter={false} showHeader={false}><Landing /></MainLayout>} />
        
        {/* Route for LIVEnoFEAR.jsx */}
        <Route path="/GOODayMITE" element={<MainLayout><GOODayMITE /></MainLayout>} />
        <Route path="/EYESonLIFE" element={<MainLayout><EYESonLIFE /></MainLayout>} />
        <Route path="/CODEisLINK" element={<MainLayout showFooter={false} showHeader={false}><CODEisLINK /></MainLayout>} />
        <Route path="/HEARmeTALK" element={<MainLayout><HEARmeTALK /></MainLayout>} />
        <Route path="/KEEPtwRICH" element={<MainLayout><KEEPtwRICH /></MainLayout>} />
        <Route path="/OPENtoWORK" element={<MainLayout><OPENtoWORK /></MainLayout>} />
        <Route path="/MOREDrCHEN" element={<MainLayout><MOREDrCHEN /></MainLayout>} />
        <Route path="/LIVEnoFEAR" element={<MainLayout showFooter={false} showHeader={false}><LIVEnoFEAR /></MainLayout>} />
        <Route path="/BLOWurMIND" element={<MainLayout showFooter={false} showHeader={false}><BLOWurMIND /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;