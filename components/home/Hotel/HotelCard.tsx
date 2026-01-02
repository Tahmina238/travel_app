import Image from "next/image";
import { FaHeart } from "react-icons/fa6";

type Props = {
  hotel: {
    id: number;
    image: string;
    name: string;
    location: string;
    rating: number;
    reviews: string;
    price: number;
  };
};

const HotelCard = ({ hotel }: Props) => {
  return (
    <div className="cursor-pointer">
      <div className="group relative h-[300] w-[300] gap-8 overflow-hidden rounded-lg flex items-center justify-center">
        {/* Hotel Image */}
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {/* Favorite Icon */}
        <div
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center
          justify-center rounded-full bg-white shadow"
        >
          <FaHeart className="h-3 w-3 text-gray-600 hover:text-red-500" />
        </div>
        {/* Overlay */}
        <div className="inset-0 bg-black opacity-20" />{" "}
      </div>

      {/* Info */}
      <div className="bottom-4 left-4 z-20 text-black">
        <h3 className="text-lg font-bold">{hotel.name}</h3>
        <p className="text-sm">{hotel.location}</p>
        <p className="text-sm underline">
          ⭐ {hotel.rating} ({hotel.reviews})
        </p>
        <p className="font-bold">Starting From US ${hotel.price}</p>
      </div>
    </div>
  );
};

export default HotelCard;
