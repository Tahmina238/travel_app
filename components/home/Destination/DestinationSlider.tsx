"use client";

import { destinationData } from "@/data/data";
import Image from "next/image";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 5,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const DestinationSlider = () => {
  return (
    <Carousel
      responsive={responsive}
      infinite
      autoPlay
      autoPlaySpeed={5000}
      keyBoardControl
      arrows
    >
      {destinationData.map((data) => (
        <div key={data.id} className="m-3">
          <div className="relative h-[400] overflow-hidden rounded-lg">
            {/* Overlay */}
            <div className="absolute inset-0 z-10 rounded-lg bg-black opacity-25" />

            {/* Image */}
            <Image
              src={data.image}
              alt={data.country}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 20vw"
            />
            {/* Text (optional) */}
          </div>

          <h3 className="text-lg font-bold">{data.country}</h3>
          <p className="text-sm text-gray-800">{data.travelers} Travelers</p>
        </div>
      ))}
    </Carousel>
  );
};

export default DestinationSlider;
