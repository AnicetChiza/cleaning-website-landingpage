import React from 'react'
import { Link } from 'react-router-dom'; 
import 'bootstrap-icons/font/bootstrap-icons.css';

const Footer = () => {
  return (
    <>
        <footer className='footer text-white pt-3 pb-3 pl-30 pr-30 max-[1250px]:pl-[50px] max-[1250px]:pr-[50px] max-[630px]:pl-[15px] max-[630px]:pr-[15px]'>
            <div className='flex flex-wrap justify-between gap-3 max-[680px]:flex-col'>
                <div className='footer-about'>
                    <h2 className='mt-3 mb-4 text-[18px]'>About us</h2>
                    <p>Stay updated with our latest cleaning tips, service updates, and helpful articles on maintaining a spotless home.</p>
                </div>
                <div className='flex flex-col'>
                    <h2 className='mt-3 mb-4 text-[18px]'>Company</h2>
                    <Link to={'/'}>About us</Link>
                    <Link to={'/'}>Service</Link>
                    <Link to={'/'}>Our team</Link>
                </div>
                <div className='flex flex-col'>
                    <h2 className='mt-3 mb-4 text-[18px]'>Know more</h2>
                    <Link to={'/'}>Support</Link>
                    <Link to={'/'}>Privacy Policy</Link>
                    <Link to={'/'}>Terms & Conditions</Link>
                </div>
                <div className='footer-about flex flex-col'>
                    <h2 className='mt-3 mb-4 text-[18px]'>Available</h2>
                    <div>
                        <p>We are opened from Monday up to Saturday, from 08:00AM until 09:00PM, welcome !</p>
                    </div>
                </div>
            </div>

            <div className='copyright border-t-[1px] border-[#d5d4d472] mt-5'>
                <p className='text-center pt-3 '>© {new Date().getFullYear()} <Link to={'/'}>Anicet CHIZA</Link>. All rights reserved.</p>
            </div>
        </footer>
    </>
  )
}

export default Footer
