"use client"
import React, { useEffect } from 'react'
import Hero  from './Hero'
import Features from './Features'
import About from './About'
import Review from './Review/Review'
import Contact from './Contact'
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles

const Home = () => {
  useEffect(()=>{
    const initAOS =async()=>{
      await import ("aos");
      AOS.init({
        duration:1000,
        easing:"ease",
        once:true,
        anchorPlacement:"top-bottom"

      })
    };
    initAOS();

  }, [])
  return (
    <div className=' overflow-hidden'>
        <Hero />
        <Features />
        <About textOrder='lg:order-1' 
        imageOrder='lg:order-2' 
        linkText='Learn More' 
        title="Pure sound, No Added Noise"/>

        <About textOrder='lg:order-2' 
        imageOrder='lg:order-1' 
        linkText='Shop Now' 
        title="Captures Pure Sound with the 70mm HD Driver"/>
        <Review />
        <Contact />

    </div>
  )
}

export default Home   