import SectionHeading from "@/components/helper/SectionHeading";
import WhyChooseCard from "./WhyChooseCard";

const WhyChoose = () => {
  return (
    <div className="py-10 pb-10 bg-orange-100">
      <SectionHeading heading="Why Choose Us" />

      <div className="mx-auto mt-16 flex w-[80%] flex-wrap justify-center gap-30">
        <div data-aos="fade-up" data-aos-anchor-placement="top-center">
          <WhyChooseCard
            image="/images/Screenshot 2026-01-01 014824.png"
            title="Best Price Guaranteed"
          />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="150"
        >
          <WhyChooseCard
            image="/images/Screenshot 2026-01-01 014834.png"
            title="Easy & Quick Booking"
          />
        </div>

        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="300"
        >
          <WhyChooseCard
            image="/images/Screenshot 2026-01-01 014841.png"
            title="24/7 Customer Support"
          />
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
