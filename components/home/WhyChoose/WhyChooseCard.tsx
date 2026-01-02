import Image from "next/image";

type Props = {
  image: string;
  title: string;
};

const WhyChooseCard = ({ image, title }: Props) => {
  return (
    <div>
      <Image
        src={image}
        width={170}
        height={170}
        alt={image}
        className="mx-auto"
      />
      {/* content */}

      <h1 className="mt-6 text-center text-gray-900 font-medium text-lg">
        {title}
      </h1>
      <p>
        Allows 24/7 booking from anywhere,
        <br />
        eliminating phone calls and paperwork.
      </p>
    </div>
  );
};

export default WhyChooseCard;
