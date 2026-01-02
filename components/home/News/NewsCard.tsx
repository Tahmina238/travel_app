import Image from "next/image";
import React from "react";

type Props = {
  image: string;
  title: string;
  date: string;
};

const NewsCard = ({ image, title, date }: Props) => {
  return (
    <div className="group relative h-[600] w-[300] gap-6 overflow-hidden rounded-lg flex items-center justify-center">
      <div className="h-[300] mt-2">
        <Image
          src={image}
          alt={title}
          width={300}
          height={300}
          className="w-full h-full object-cover rounded-lg"
        />
        {/* text content  */}
        <h3
          className="mt-6 text-lg font-bold text-gray-950 hover:text-blue-850 cursor-pointer  
          transition-all duration-200 "
        >
          {title}
        </h3>
        <p className="mt-3 text-md text-gray-900">{date}</p>
      </div>
    </div>
  );
};

export default NewsCard;
