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
        {/* Landing page for https://chentriangoes.github.io/Yi-tsun_Chen/  */}
        <Route path="/Yi-tsun_Chen" element={<MainLayout showFooter={false} showHeader={false}><Landing /></MainLayout>} />        
        {/* Landing page for https://chentriangoes.github.io/  */}
        <Route path="/" element={<MainLayout showFooter={false} showHeader={false}><Landing /></MainLayout>} />
        
        {/* Route for LIVEnoFEAR.jsx */}
        <Route path="/GOODayMITE" element={<MainLayout showFooter={false} showHeader={false}><GOODayMITE /></MainLayout>} />
        <Route path="/EYESonLIFE" element={<MainLayout showFooter={false} showHeader={false}><EYESonLIFE /></MainLayout>} />
        <Route path="/CODEisLINK" element={<MainLayout showFooter={false} showHeader={false}><CODEisLINK /></MainLayout>} />
        <Route path="/HEARmeTALK" element={<MainLayout showFooter={false} showHeader={false}><HEARmeTALK /></MainLayout>} />
        <Route path="/KEEPtwRICH" element={<MainLayout showFooter={false} showHeader={false}><KEEPtwRICH /></MainLayout>} />
        <Route path="/OPENtoWORK" element={<MainLayout showFooter={false} showHeader={false}><OPENtoWORK /></MainLayout>} />
        <Route path="/MOREDrCHEN" element={<MainLayout showFooter={false} showHeader={false}><MOREDrCHEN /></MainLayout>} />
        <Route path="/LIVEnoFEAR" element={<MainLayout showFooter={false} showHeader={false}><LIVEnoFEAR /></MainLayout>} />
        <Route path="/BLOWurMIND" element={<MainLayout showFooter={false} showHeader={false}><BLOWurMIND /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;