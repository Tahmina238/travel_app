import SectionHeading from "@/components/helper/SectionHeading";
import React from "react";
import NewsCard from "./NewsCard";

const News = () => {
  return (
    <div className=" pt-2 pb-2">
      {/* section heading */}
      <SectionHeading heading="Exiting Travel News for You" />
      {/* news */}
      <div className="mx-auto mt-4 flex w-[95%] flex-wrap justify-center gap-8">
        <div data-aos="fade-right" data-aos-anchor-placement="top-center">
          <NewsCard
            image="https://i.ibb.co/sJsZq0YL/n1.jpg"
            title="Top 10 place to visit in Australia"
            date="2025"
          />{" "}
        </div>

        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="100"
        >
          <NewsCard
            image="https://i.ibb.co/sJsZq0YL/n2.jpg"
            title="Top 10 place to visit in Bangladesh"
            date="2025"
          />{" "}
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="200"
        >
          <NewsCard
            image="https://i.ibb.co/sJsZq0YL/n3.jpg"
            title="Top 10 place to visit in Pakistan"
            date="2025"
          />{" "}
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="300"
        >
          <NewsCard
            image="https://i.ibb.co/sJsZq0YL/n4.jpg"
            title="Top 10 place to visit in Newzeland"
            date="2025"
          />
        </div>
      </div>
    </div>
  );
};

export default News;
