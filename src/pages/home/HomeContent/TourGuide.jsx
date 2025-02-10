import { useRef, useState } from "react";
import { Link } from "react-router-dom";

const TourGuide = () => {
  const scrollContainerRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollLeft += direction * scrollAmount;
    }
  };
  const [isFilled, setIsFilled] = useState(false);

  const toggleHeart = () => {
    setIsFilled((prev) => !prev);
  };

  return (
    <section>
      <h2 className="text-start text-2xl font-bold mb-6">
        <Link
          className="main hover:text-[#4f9ed2] font-bold "
          to="/Home/tour-guide"
        >
          Tour Guide
        </Link>
      </h2>

      <div
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-y-auto scrollbar-hide"
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((item) => (
          <div
            key={item}
            className="min-w-[300px] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative">
              {/* الصورة */}
              <img
                src="https://th.bing.com/th/id/OIP.SA2EuMQ9Y3_aGhhURlHLWAHaHL?rs=1&pid=ImgDetMain"
                alt="Guide"
                className="w-full h-48 object-cover"
              />
              {/* السعر فوق الصورة */}
              <span className="absolute bottom-0 right-0 bg-[#162c58] text-white px-3 py-1 rounded text-sm font-semibold">
                500 EGP/Hr
              </span>
              {/* أيقونة القلب على الصورة */}
              <span
                className="absolute top-2 right-2 text-2xl cursor-pointer"
                onClick={toggleHeart}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill={isFilled ? "red" : "none"}
                  stroke={isFilled ? "none" : "red"}
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
            </div>
            <div className="p-4">
              <h3 className="flex text-start text-lg font-semibold text-gray-800">
                Ahmed Fathy
              </h3>
              <p className="text-gray-600 text-sm mb-2 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  width="2em"
                  height="1.7em"
                >
                  <path
                    fill="gray"
                    fillRule="evenodd"
                    d="M11 5a.75.75 0 0 1 .688.452l3.25 7.5a.75.75 0 1 1-1.376.596L12.89 12H9.109l-.67 1.548a.75.75 0 1 1-1.377-.596l3.25-7.5A.75.75 0 0 1 11 5m-1.24 5.5h2.48L11 7.636zM5 1a.75.75 0 0 1 .75.75v1.261a25 25 0 0 1 2.598.211a.75.75 0 1 1-.2 1.487q-.33-.045-.662-.08A13 13 0 0 1 5.92 8.058q.356.456.752.873a.75.75 0 0 1-1.086 1.035A13 13 0 0 1 5 9.307a13 13 0 0 1-2.841 2.546a.75.75 0 0 1-.827-1.251A11.6 11.6 0 0 0 4.08 8.057a13 13 0 0 1-.554-.938a.75.75 0 1 1 1.323-.707l.15.271c.388-.68.708-1.405.952-2.164a24 24 0 0 0-4.1.19a.75.75 0 0 1-.2-1.487q1.28-.171 2.598-.211V1.75A.75.75 0 0 1 5 1"
                    clipRule="evenodd"
                  ></path>
                </svg>
                English, Japanese
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-end mt-4">
        <div className="flex space-x-4">
          <button
            className="w-12 h-12 flex justify-center items-center rounded-full border-2 bg-white border-blue-500 text-[#46a0db] shadow-lg hover:bg-blue-100 transition duration-300"
            style={{ boxShadow: "0 4px 6px rgba(70, 160, 219, 0.5)" }}
            onClick={() => handleScroll(-1)}
          >
            &lt;
          </button>
          <button
            className="w-12 h-12 flex justify-center items-center rounded-full bg-[#46a0db] text-white shadow-lg hover:bg-[#275878] transition duration-300"
            style={{ boxShadow: "0 4px 16px rgba(70, 160, 219, 0.5)" }}
            onClick={() => handleScroll(1)}
          >
            &gt;
          </button>
        </div>
      </div>
    </section>
  );
};

export default TourGuide;
