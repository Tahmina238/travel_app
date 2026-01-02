import SectionHeading from "@/components/helper/SectionHeading";
import React from "react";
import DestinationSlider from "./DestinationSlider";

const Destination = () => {
  return (
    <div className="bg-amber-50 pt-10 pb-8">
      {/* sextion heading */}
      <SectionHeading heading="Exploring Popular Destination" />
      {/* section content */}
      <div className="mt-14 w-[80%] mx-auto">
        {/* destination slider */}

        <DestinationSlider />
      </div>
    </div>
  );
};

export default Destination;
