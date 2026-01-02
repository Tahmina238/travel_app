"use client";

import { navLinks } from "@/constant/Constant";
import Link from "next/link";
import React from "react";
import { CgClose } from "react-icons/cg";

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

const MobileNav = ({ showNav, closeNav }: Props) => {
  const navOpen = showNav ? "translate-x-0" : "translate-x-[-100%]";
  return (
    <div>
      {/* overlay */}
      <div
        className={` fixed  ${navOpen} inset-0 bg-black transition-opacity duration-500 opacity-70 z-1002
              w-full h-screen`}
      ></div>
      {/* navlinks */}
      <div
        className={` text-white ${navOpen}  fixed flex flex-col justify-center transition-transform duration-500 delay-300
       w-[60%] h-[60%] sm:w-[60%]  bg-rose-900 space-y-6 z-1050 `}
      >
        {navLinks.map((link) => {
          return (
            <Link href={link.url} key={link.id}>
              <p className="text-white text-[20px] w-fit ml-12   border-b-[1.5px] border-white pb-1 sm:text-[30px]"></p>
              {link.label}
            </Link>
          );
        })}

        {/* close button */}
        <CgClose
          onClick={closeNav}
          className="absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8"
        />
      </div>
    </div>
  );
};

export default MobileNav;
