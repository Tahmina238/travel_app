type Props = {
  heading: string;
};

const SectionHeading = ({ heading }: Props) => {
  return (
    <div className="mx-auto w-[80%] ">
      <h1 className="mt-4 text-4xl font-bold text-blue-950 sm:text-3xl">
        {heading}
      </h1>

      <p className="mt-2 text-sm font-medium text-gray-950 sm:text-base ">
        travel by air is cheaper than it used to be
      </p>
    </div>
  );
};

export default SectionHeading;
