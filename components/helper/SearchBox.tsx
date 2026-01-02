import { FaCalendarWeek } from "react-icons/fa6";
import { IoMap, IoPeople } from "react-icons/io5";

const SearchBox = () => {
  return (
    <div
      className="relative mx-auto mt-8 grid w-[90%] max-w-6xl grid-cols-1 gap-8
      rounded-lg bg-white py-8  px-4 shadow-lg
      sm:mt-12 sm:grid-cols-2 lg:grid-cols-4"
    >
      {/* Location */}
      <div className="flex p-3 items-center gap-4">
        <IoMap className="h-8 w-8 text-blue-600" />
        <div className="w-full">
          <p className="text-lg font-medium">Location</p>
          <input
            type="text"
            placeholder="Where are you going?"
            className="w-full border-none outline-none placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Start Date */}
      <div className="flex items-center  gap-3">
        <FaCalendarWeek className="h-6 w-6 text-blue-600" />
        <div className="w-full">
          <p className="text-lg font-medium">Start Date</p>
          <input
            type="date"
            className="w-full border-none outline-none text-gray-600"
          />
        </div>
      </div>

      {/* End Date */}
      <div className="flex items-center gap-4">
        <FaCalendarWeek className="h-6 w-6 text-blue-600" />
        <div className="w-full">
          <p className="text-lg font-medium">End Date</p>
          <input
            type="date"
            className="w-full border-none outline-none text-gray-600"
          />
        </div>
      </div>

      {/* Guests */}
      <div className="flex items-center gap-4">
        <IoPeople className="h-6 w-6 text-blue-600" />
        <div className="w-full">
          <p className="text-lg font-medium">Guests</p>
          <p className="text-sm text-gray-600">1 guest · 1 room</p>
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
