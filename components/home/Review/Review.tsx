import React from "react";
import { FaStar } from "react-icons/fa6";
import ReviewSlider from "./ReviewSlider";

const Review = () => {
  return (
    <div className="pt-20 pb-20 flex flex-col items-center bg-blue-900 w-full h-full">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ">
        <div>
          {/* text rating */}
          <h1 className="text-2xl font-semibold text-white">
            What our Customer are saying Us?
          </h1>
          <p className="mt-6 text-gray-200">
            Allows 24/7 booking from anywhere,
            <br />
            eliminating phone calls and paperwork. Allows 24/7 booking from
            anywhere,
            <br />
            eliminating phone calls and paperwork.
          </p>
          {/* ratings */}
          <div className="mt-6 flex itemes-center spaxe-x-6">
            <div className="">
              <p className="text-xl text-white font-bold">4.8</p>
              <p className="text-white mb-2">Overall Ratings</p>
              <div className="flex items-center">
                <FaStar className="text-white" />{" "}
                <FaStar className="text-white" />{" "}
                <FaStar className="text-white" />{" "}
                <FaStar className="text-white" />{" "}
                <FaStar className="text-white" />
              </div>
            </div>
          </div>
        </div>
        {/* slider */}
        <div className="overflow-hidden">
          <ReviewSlider />
        </div>
      </div>
    </div>
  );
};

export default Review;
