import React from 'react';
import { FaMailBulk, FaPhone, FaFacebook } from 'react-icons/fa';

const quickLinks = [
  "About us",
  "Terms of use",
  "FAQ",
  "Support",
  "Contact"
];

function Footer() {
  return (
    <>
      <footer className='bg-[#3e65a0] font-[Arial] w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 text-white font-medium p-5 sm:p-6 lg:p-8'>
        {/* Logo and Description */}
        <div className='flex flex-col items-center sm:items-start'>
          <img
            className='w-16 h-16 sm:w-20 sm:h-20 cursor-pointer mb-3'
            src='https://lms3.numl.edu.pk/pluginfile.php/1/theme_eguru/logo/1751457339/logo%20numlresize.png'
            alt='NUML Logo'
          />
          <p className='cursor-auto text-sm sm:text-base text-center sm:text-left'>
            National University of Modern Languages providing more than 75 oriental and occidental languages Degree Courses, Diplomas and Certificates.
          </p>
        </div>

        {/* Quick Links */}
        <div className='flex flex-col items-center sm:items-start'>
          <h3 className='font-bold text-lg sm:text-xl mb-3 sm:mb-4'>Quick Links</h3>
          <nav className='flex items-center sm:items-start flex-col space-y-2 sm:space-y-3'>
            {quickLinks.map((link, i) => (
              <a
                href="#"
                className='hover:underline cursor-pointer text-sm sm:text-base'
                key={i}
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        {/* Follow Us */}
        <div className='flex flex-col items-center sm:items-start'>
          <h3 className='font-bold text-lg sm:text-xl mb-3 sm:mb-4'>Follow Us</h3>
          <a
            href="#"
            className='flex items-center gap-2 hover:text-gray-200 transition-colors cursor-pointer'
          >
            <span className='text-xl sm:text-2xl'><FaFacebook /></span>
            <h4 className='font-bold text-sm sm:text-base'>Facebook</h4>
          </a>
        </div>

        {/* Contact Us */}
        <div className='flex flex-col items-center sm:items-start'>
          <h3 className='font-bold text-lg sm:text-xl mb-3 sm:mb-4'>Contact Us</h3>
          <div className='space-y-2 sm:space-y-3 flex flex-col items-center sm:items-start text-center sm:text-left'>
            <h3 className='text-sm sm:text-base'>Sector H-9 Khayaban-e-Johar, Islamabad</h3>

            <div className='flex items-center gap-1.5'>
              <span className='text-sm sm:text-base'><FaPhone /></span>
              <h4 className='text-sm sm:text-base'>Phone:</h4>
              <a
                href='tel:+92-51-9265100'
                className='hover:underline text-sm sm:text-base'
              >
                +92-51-9265100
              </a>
            </div>

            <div className='flex items-center gap-1.5'>
              <span className='text-sm sm:text-base'><FaMailBulk /></span>
              <h4 className='text-sm sm:text-base'>E-Mail:</h4>
              <a
                href='mailto:lms@numl.edu.pk'
                className='hover:underline text-sm sm:text-base break-all'
              >
                lms@numl.edu.pk
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright Section */}
      <div className='bg-[#2b4e84] h-auto sm:h-16 text-white text-center flex items-center justify-center p-4 sm:p-0'>
        <p className='text-xs sm:text-sm md:text-base'>
          Copyright © 2020 - Developed by <span className='underline cursor-pointer'>Muhammad Abdullah</span>
        </p>
      </div>
    </>
  );
}

export default Footer;