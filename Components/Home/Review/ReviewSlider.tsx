"use client"

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReviewCard from "./ReviewCard";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  }
};
const ReviewSlider = () => {
  return (
    <Carousel
  
  responsive={responsive}
 
  infinite={true}
  autoPlay={true}
  autoPlaySpeed={4000}
  keyBoardControl={true}
>
  <ReviewCard image="/images/logo1.jpg" name="Mrs Christianah" role="Founder Belkris Kouture" />
  <ReviewCard image="/images/logo2.jpg" name="Mrs Oluwagbemisola" role="Founder Belkris Foods" />
  <ReviewCard image="/images/grid1.jpg" name="Mrs Emiloju" role="Co-founder Belkris Institute" />
 
</Carousel >
  )
}

export default ReviewSlider