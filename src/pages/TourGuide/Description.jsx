import { useState } from "react";
import Img from "../../assets/image.png";
const Description = () => {
  const [isLiked, setIsLiked] = useState(false);
  const handleClick = () => {
    setIsLiked(!isLiked);
  };
  return (
    <div className="max-w-8xl mx-auto bg-white  rounded-lg p-7 flex flex-col md:flex-row pt-8 ">
      {/* Left Side: Image */}
      <div className="pr-10 w-3/4">
        <div className="">
          <img
            src={Img}
            alt="restaurant"
            className=" object-cover rounded-md"
          />
        </div>
        {/* Info Bar */}
       
      </div>

      {/* Right Side: Text */}
      <div className=" flex flex-col justify-around text-left">
        <div>
          <h2 className=" text-2xl font-bold text-[#275878]  ">
          Ahmed Mostafa
          </h2>
          <p className="text-gray-800 mb-2">
            Nestled along the stunning banks of the Nile River in Cairo, the
            Grand Nile Tower Hotel offers a luxurious retreat with breathtaking
            views and world-class amenities. This iconic 5-star hotel features
            elegantly designed rooms, a revolving restaurant on the 41st floor
            providing panoramic vistas, and a wellness center overlooking the
            river. Guests can indulge in a variety of dining experiences, from
            international cuisine to authentic Egyptian dishes, and even enjoy a
            private yacht for unique adventures. Ideal for both leisure and
            business travelers, the hotel boasts state-of-the-art conference
            facilities.
          </p>
            <div className="mb-6">
            <div className="inline-block border   text-[#275878] px-3 py-1 rounded text-sm font-medium mt-2 mb-1">
              Language
            </div>
            <div className="flex gap-4">
              <span className="text-gray-800 font-medium">English</span>
              <span className="text-gray-800 font-medium">German</span>
              <span className="text-gray-800 font-medium">Arabic</span>
            </div>
          </div>
          
        </div>

        {/* Button and Like */}
        <div className="flex items-center gap-4 mt-2">
          <button className="bg-[#275878] text-white px-6 py-2 rounded-md hover:bg-[#1e4660] transition">
            Message
          </button>

          <button
            onClick={handleClick}
            className="w-16 h-10 bg-blue-100 border-2 border-blue-300 rounded-lg flex items-center justify-center hover:bg-blue-200 transition-colors duration-200"
          >
            <svg
              className={`w-8 h-8 transition-all duration-200 ${
                isLiked
                  ? "text-blue-300 fill-white"
                  : "text-[#275878] fill-[#275878]"
              }`}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Description;
