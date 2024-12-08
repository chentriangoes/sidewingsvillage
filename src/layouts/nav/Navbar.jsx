import React from 'react';
//import { Link, useLocation } from 'react-router-dom';
//import ShadeButton from '../../components/button/ShadeButton';
//import logo from '../../images/logo.jpg';
 
export default function Navbar() {
    /* const navItems = [
        { title: 'More', link: '/MOREDrCHEN' },
        { title: 'EYES on LIFE', link: '/EYESonLIFE' },
        { title: 'CODEisLINK', link: '/CODEisLINK' },
        { title: 'About LIVEnoFEAR', link: '/LIVEnoFEAR' },
      ];

    const liStyle = {
        listStyle: "none",
    };

    const location = useLocation();

    function isActive(link) {
        return location.pathname === link;
    }

    function redirect(link){
        //navigate(link);
    } */

  return (
    <nav className='navbar'>
        <ul className='flex items-center justify-center'>
            {/*<li style={liStyle}><img src={logo} className="App-logo" alt="logo" /></li>

            {navItems.map((item) => {
                return (
                    <li key={item.link} style={liStyle}>
                        <ShadeButton onClick={redirect(item.link)} isActive={isActive(item.link)}>

                            <Link className="font-base" to={item.link} >
                                {item.title}
                            </Link>
                        </ShadeButton>
                    </li>
                );
            })} */}
        </ul>
    </nav>
  );
}
