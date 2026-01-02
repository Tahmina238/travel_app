import SectionHeading from "@/components/helper/SectionHeading";
import React from "react";
import HotelCard from "./HotelCard";
import { hotelsData } from "@/data/data";

const Hotel = () => {
  return (
    <div className="pt-10 pb-8">
      <SectionHeading heading="Recommended Hotels" />
      <div className="mx-auto mt-16 flex w-[80%] flex-wrap justify-center gap-8">
        {hotelsData.map((data, i) => {
          return (
            <div
              key={data.id}
              data-aos="fade-right"
              data-aos-anchor-placement="top-center"
              data-aos-delay={`${i * 100}`}
            >
              <HotelCard hotel={data} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Hotel;
