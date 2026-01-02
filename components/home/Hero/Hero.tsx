import SearchBox from "@/components/helper/SearchBox";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative h-[120vh] w-full sm:h-screen overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-blue-950 opacity-70" />
      {/* Background Video */}
      <video
        src="/images/hero1 (1).mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Text Content */}
      <div className="absolute inset-0 z-20 flex  flex-col items-center justify-center ">
        <div data-aos="fade-up">
          <h1
            className="mb-4 text-center text-[25px] font-bold uppercase tracking-[0.7rem]
          text-white md:text-[35px] lg:text-[45px] "
          >
            Let’s Enjoy The Nature
          </h1>
          <p className="md:text-base text-center text-lg text-white font-normal [word-spacing-5px]">
            Get the best prices on 2000,000+ properties worldwide
          </p>
        </div>

        {/*  */}
        <SearchBox />
        <Link
          href="#"
          className="group relative -mt-4 overflow-hidden rounded bg-rose-600 px-24 py-2.5 
          text-white transition-all duration-300 ease-out 
          hover:bg-linear-to-r hover:from-red-500 hover:to-red-400
          hover:ring-2 hover:ring-red-400 hover:ring-offset-2"
        >
          <span
            className="absolute right-0 h-28 w-7 translate-x-12 rotate-12 
            bg-white opacity-10 -transition-transform duration-1000 
            group-hover:translate-x-[-150%]"
          />
          <span className="relative font-bold">Search</span>
        </Link>
      </div>
    </div>
  );
};

export default Hero;
