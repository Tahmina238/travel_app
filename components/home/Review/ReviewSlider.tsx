"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";
import { reviewData } from "@/data/data";
import { FaStar } from "react-icons/fa6";
import Image from "next/image";
const ReviewSlider = () => {
  return (
    <div className="text-white">
      <Swiper
        effect={"cards"}
        grabCursor={true}
        modules={[EffectCards]}
        className="md:w-[450] md:h-[350] w-[90%] h-[300]"
      >
        {reviewData.map((data) => {
          return (
            <SwiperSlide key={data.id} className="bg-white rounded-3xl block">
              <div className="w-[80%] mx-auto mt-16">
                {/* review texts */}
                <p className="text-gray-800 text-lg md:text-base font-semibold">
                  {data.review}
                </p>
                {/* icon */}
                <div className="flex items-center mt-4">
                  <FaStar className="text-yellow-600  md:w-6 md:h-6 w-3 h-3"></FaStar>{" "}
                  <FaStar className="text-yellow-600  md:w-6 md:h-6 w-3 h-3"></FaStar>{" "}
                  <FaStar className="text-yellow-600  md:w-6 md:h-6 w-3 h-3"></FaStar>{" "}
                  <FaStar className="text-yellow-600  md:w-6 md:h-6 w-3 h-3"></FaStar>{" "}
                  <FaStar className="text-yellow-600  md:w-6 md:h-6 w-3 h-3"></FaStar>
                </div>
                {/* user profile */}
                <div className="m-8">
                  <div className=" flex items-center space-x-4 mx-auto ">
                    <Image
                      src={data.image}
                      alt="client"
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    <div>
                      <p className=" text-gray-700 text-md sm:text-lg font-semibold">
                        {data.name}
                      </p>
                      <p className="text-gray-600 text-sm sm:text-sm font-semibold ">
                        {data.profession}r
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default ReviewSlider;
