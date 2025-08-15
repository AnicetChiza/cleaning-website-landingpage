import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const classList = "hover:text-[#53db53] pl-3 pr-3 pt-2 pb-2 rounded-[5px]";

  return (

        <nav>
            <div className='heading w-full z-10 fixed flex items-center justify-between pt-9 pb-8 pl-30 pr-30 backdrop-blur-sm max-[1250px]:pl-[50px] max-[1250px]:pr-[50px] max-[750px]:pl-[15px] max-[750px]:pr-[15px]'>
                
                {/* Logo */}
                <div className='logo'>
                    <h2><span>Pro</span>Cleaning</h2>
                </div>

                {/* Menu desktop */}
                <div className='hidden max-[750px]:hidden md:flex items-center gap-4'>
                    <NavLink
                        to='/'
                        className={({ isActive }) =>
                        isActive
                            ? "text-[#53db53] font-bold"
                            : "hover:text-[#53db53] pl-3 pr-3 pt-2 pb-2 rounded-[5px]"
                        }
                    >
                        Home
                    </NavLink>

                    <ScrollLink
                        className="hover:text-[#53db53] font-bold"
                        to='quote'
                        smooth={true}
                        duration={500}
                        offset={-100}
                    >
                        Get a quote
                    </ScrollLink>

                    <ScrollLink
                        className="hover:text-[#53db53] font-bold"
                        to='services'
                        smooth={true}
                        duration={500}
                        offset={-100}
                    >
                        Services
                    </ScrollLink>

                    <ScrollLink
                        className="hover:text-[#53db53] font-bold"
                        to='about'
                        smooth={true}
                        duration={500}
                        offset={-100}
                    >
                        About Us
                    </ScrollLink>

                    <ScrollLink
                        className="hover:text-[#53db53] font-bold"
                        to='contact'
                        smooth={true}
                        duration={500}
                        offset={-100}
                    >
                        Contact us
                    </ScrollLink>
                </div>


                {/* Icône hamburger (mobile) */}
                <div className='md:hidden max-[750px]:block'>
                    <button className='cursor-pointer' onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
                    </button>
                </div>
            </div>

            {/* Menu mobile */}
            {menuOpen && (
                <div className='fixed top-[102px] left-0 w-full bg-white shadow-lg flex flex-col items-center gap-4 p-10 md:hidden z-20'>
                    <NavLink onClick={() => setMenuOpen(false)} className={classList} to={'/'}>Home</NavLink>
                    <NavLink onClick={() => setMenuOpen(false)} className={classList} to={'/About'}>About us</NavLink>
                    <ScrollLink onClick={() => setMenuOpen(false)} className={classList} to={'services'} smooth={true} duration={500} offset={-100}>Services</ScrollLink>
                    <NavLink onClick={() => setMenuOpen(false)} className={classList} to={'/Blog'}>Blog</NavLink>
                    <NavLink onClick={() => setMenuOpen(false)} className={classList} to={'/Contact'}>Contact us</NavLink>
                </div>
            )}
        </nav>
    )
}

export default Navbar
