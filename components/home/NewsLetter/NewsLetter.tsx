import { Button } from "@/components/ui/button";
import React from "react";
import { BsEnvelopePaper } from "react-icons/bs";

const NewsLetter = () => {
  return (
    <div className="bg-black pt-8 pb-16 flex flex-col items-center justify-center ">
      <BsEnvelopePaper className="w-16 h-16 mt-10 text-white" />
      <h1 className="text-white text-lg font-semibold sm:text-xl md:text-2xl mt-10 tracking-widest">
        Your Travel Journey Starts Here
      </h1>
      <p className="mt-4 text-white text-sm sm:text-sm">
        Signup and we&apos;ll send the best deal with you
      </p>
      {/* subscribtion and button */}

      <div className="mt-6 w-full">
        <input
          type="text"
          placeholder="Email"
          className=" mt-8 px-6 py-3.5 bg-white w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%]
          block mx-auto rounded-lg outline-none"
        />
        <Button
          className="mt-3 px-6  text-white  bg-blue-900  hover:bg-blue-950 transition-all duration-200 w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] block
         mx-auto rounded-lg outline-none "
        >
          Subscribe
        </Button>
      </div>
    </div>
  );
};

export default NewsLetter;
