import { useRef } from "react";
import { Link } from "react-router-dom";
export default function ExploreCities() {
  const scrollContainerRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollLeft += direction * scrollAmount;
    }
  };

  return (
    <section className="mb-12">
            <h2 className="text-start text-2xl font-bold mb-6"><Link className="main hover:text-[#4f9ed2] font-bold " to="/Home/cities">Explore Cities</Link></h2>

      <div
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-y-auto scrollbar-hide"
      >
        {[
          "Cairo",
          "North Coast",
          "Dahab",
          "Alex",
          "hhhhhhhhh",
          "Gaza",
          "HHHHHHHHHH",
          "UUUUUUUUUUUU",
          "oooooooooooo",
          "YYYYYYYYYYY",
        ].map((city, index) => (
          <div
            key={index}
            className="min-w-[200px] h-40 bg-[url('https://th.bing.com/th/id/OIP.DSPmfqu7bA9qnl-nrZUKMQHaFH?rs=1&pid=ImgDetMain')] rounded-lg flex items-center justify-center font-semibold text-lg relative"
          >
            <span className="absolute top-2 right-2 text-red-500 text-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-6 h-6"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
            {city}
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
}
