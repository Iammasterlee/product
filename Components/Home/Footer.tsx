import React from 'react'
import {  FaFacebook, FaLinkedin, FaTiktok, FaYoutube } from 'react-icons/fa'
import {  FaX } from 'react-icons/fa6'

const Footer = () => {
  return (
    <div className='pt-16 pb-16 bg-gray-950 '>
        <div className='w-[80%] mx-auto items-start grid-cols-1 sm:grid-cols-4 grid md:grid-col-2 lg:grid-cols-4 gap-10'>
    {/* first part */}
    <div>
        <div className='text-white font-bold text-3xl '>ChristLee</div>
        <p className='mt-5 font-semibold text-gray-300 text-sm '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque possimus voluptatibus veniam aperiam, itaque temporibus?</p>
{/* social links */}
<div className='flex items-center text-white space-x-4 mt-6'>
    <div className='w-8 h-8 bg-blue-700 flex items-center justify-center flex-col rounded-full'>
        <FaFacebook />

    </div>
    <div className='w-8 h-8 bg-gray-800 flex items-center justify-center flex-col rounded-full'>
        <FaX />

    </div>
    <div className='w-8 h-8 bg-sky-500 flex items-center justify-center flex-col rounded-full'>
        <FaLinkedin />

    </div>
    <div className='w-8 h-8 bg-gray-800 flex items-center justify-center flex-col rounded-full'>
        <FaTiktok />

    </div>
    <div className='w-8 h-8 bg-rose-700 flex items-center justify-center flex-col rounded-full'>
        <FaYoutube/>

    </div>
</div>

    </div>
    {/* second part */}
    <div className='space-y-5 '>
        <h1 className='text-lg text-white font-bold '>Category</h1>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>About us</p>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>Services</p>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>Our Customer</p>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>Portfolio</p>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>Blogs</p>
    </div>
    {/* Third  part */}
    <div className='space-y-5 '>
        <h1 className='text-lg text-white font-bold '>Support</h1>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>Legal Information</p>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>terms and Condition</p>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>Report Abuse</p>
        <p className='text-gray-300 hover:text-gray-400 font-medium cursor-pointer text-sm'>Privcy Policy</p>
        
    </div>

    {/* fourth Part */}
    <div>
         <h1 className='text-lg text-white font-bold '>Get In Touch</h1>
         <div className='mt-6'>
            <h1 className='text-sm text-white'>Our Mobile Number</h1>
            <h1 className='text-base font-bold text-white mt-1'>+2349139943383</h1>

         </div>
         <div className='mt-6'>
            <h1 className='text-sm text-white'>Our Address</h1>
            <h1 className='text-base font-bold text-white mt-1'>25, St. Mary Street, Agodo Egbe, Lagos State.</h1>

         </div>
    </div>

        </div>

        {/* Bottom Part */}
        <div className='mt-8 w-[80%] mx-auto border-t pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm '>
            <p className='text-center md:text-left'>Copyright &copy; {new Date().getFullYear()} All rights reserved</p>

            <div className='flex items-center space-x-4 mt-4 md:mt-0'>
                <span>Social:</span>
                <span className='text-gray-500 hover:text-gray-800 '>
                    <FaFacebook />

                </span>
                <span className='text-gray-500 hover:text-gray-800 '>
                    <FaX />

                </span>
                <span className='text-gray-500 hover:text-gray-800 '>
                    <FaTiktok />

                </span>
                <span className='text-gray-500 hover:text-gray-800 '>
                    <FaYoutube />

                </span>
            </div>
        </div>
    </div>
  )
}

export default Footer