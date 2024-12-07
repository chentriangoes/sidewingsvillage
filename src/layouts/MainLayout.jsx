import React from 'react';
//import Navbar from './nav/Navbar'; 
import Footer from './footer/Footer';
import "./MainLayout.css";

export default function MainLayout({ children, showHeader = true, showFooter = true }) {
  console.log("Rendering MainLayout with showFooter:", showFooter);
  console.log("Children in MainLayout:", React.Children.toArray(children));
  return (
    <div className="animated-background">
      {/* Conditionally render the header */}
      {/*showHeader && <Navbar/>*/}


      {/* Main content */}
      <div className="content-container">
        {children}
      </div>

      {/* Conditionally render the footer */}
      {showFooter && <Footer />}
    </div>
  );
}
