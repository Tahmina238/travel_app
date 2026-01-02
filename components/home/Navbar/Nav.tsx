"use client";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/constant/Constant";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImAirplane } from "react-icons/im";

type Props = {
  openNav: () => void;
};
const Nav = ({ openNav }: Props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true);
      if (window.scrollY <= 90) setNavBg(false);
    };

    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      className={` ${
        navBg ? " bg-blue-600 shadow-md" : "fixed"
      }transition-all duration-200 h-[12vh] z-1000 fixed w-full`}
    >
      <div className="flex justify-between items-center h-full  w-[90%] xl:w-[80%] mx-auto">
        {/* logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-red-300 h-10 w-10 mt-2  rounded-full flex items-center justify-center flex-col">
            <ImAirplane w-6 h-6 text-white />
          </div>
          <h1 className="text-xl md:text-2xl text-amber-600 uppercase font-bold mt-3 ">
            Ticket.com
          </h1>
        </div>
        {/* navlink */}
        <div className=" hidden lg:flex items-center  space-x-10  ">
          {navLinks.map((link) => {
            return (
              <Link href={link.url} key={link.id}>
                <p
                  className="relative text-white text-base font-medium w-fit block after:block 
                  after:content-none['] after:absolute after:h-3px after:bg-yellow-300 after:w-full
                   after:scale-x-0 after:hover:scale-x-100 after:transition duration-300 
                   after:origin-right"
                >
                  {link.label}
                </p>
              </Link>
            );
          })}
        </div>
        {/* button */}
        <div className="flex items-center space-x-4">
          <Button className="md:px-12 md:py-2.5 px-8 py-2 text-black bg-white hover:bg-gray-200 transition-all duration-200 rounded-lg">
            Book Now
          </Button>
        </div>

        {/* burger menu */}
        <div>
          <GiHamburgerMenu
            onClick={openNav}
            className="w-8 h-8 cursor-pointer text-white lg:hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Nav;
