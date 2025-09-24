import React from 'react'
import { FaFingerprint } from 'react-icons/fa'
import { HiOutlineChat } from 'react-icons/hi'
import { IoAppsOutline, IoWifiOutline } from 'react-icons/io5'
import { MdNotifications, MdOutlineTouchApp } from 'react-icons/md'

const featureData=[
  {
    title:"Touch to buy",
    description: "This product is of high quality which cannot be found anywhere else.",
    icon:<MdOutlineTouchApp className='w-12 h-12 text-pink-600 mx-auto' />
  },
  {
    title:"Secure Data",
    description: "This product is of high quality which cannot be found anywhere else.",
    icon:<FaFingerprint  className='w-12 h-12 text-pink-600 mx-auto' />
  },
  {
    title:"Instant Chat",
    description: "This product is of high quality which cannot be found anywhere else.",
    icon:<HiOutlineChat     className='w-12 h-12 text-pink-600 mx-auto' />
  },
  {
    title:"Live Notification",
    description: "This product is of high quality which cannot be found anywhere else.",
    icon:<MdNotifications   className='w-12 h-12 text-pink-600 mx-auto' />
  },
  {
    title:"Wifi Support",
    description: "This product is of high quality which cannot be found anywhere else.",
    icon:<IoWifiOutline  className='w-12 h-12 text-pink-600 mx-auto' />
  },
  {
    title:"App Watch ",
    description: "This product is of high quality which cannot be found anywhere else.",
    icon:<IoAppsOutline  className='w-12 h-12 text-pink-600 mx-auto' />
  },
]
 
const Features = () => {
  return (
    <div className='pt-16 pb-16 '
    
         
    >
      <div className='w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10'>
        {featureData.map((feature, index)=>(

          <div
           data-aos="fade-up"
         data-aos-delay={index * 100}
         data-aos-anchor-placement="top-center"
          key={index} className='text-center mx-auto'>

            {/* icon */}
            <div className='mx-auto text-center '>{feature.icon} </div>
            {/* title */}

            <h1 className='mt-4 text-lg font-semibold text-gray-900 dark:text-white'>{feature.title}</h1>

            {/* description */}

            <p className='text-sm text-gray-600 dark:text-gray-300 mt-4'>{feature.description}</p>

          </div>
        )
          

        )}

      </div>
    </div>
  )
}

export default Features