import { useState, useRef } from "react";
import { Link } from "react-router-dom";

export default function ExploreCities() {
  const scrollContainerRef = useRef(null);

  const [cities, setCities] = useState([
    { id: 1, name: "Cairo", isLiked: false, stars: 3 },
    { id: 2, name: "North Coast", isLiked: false, stars: 4 },
    { id: 3, name: "Dahab", isLiked: false, stars: 5 },
    { id: 4, name: "Alex", isLiked: false, stars: 2 },
    { id: 5, name: "Gaza", isLiked: false, stars: 4 },
    { id: 6, name: "Sharm El-Sheikh", isLiked: false, stars: 5 },
    { id: 7, name: "Luxor", isLiked: false, stars: 3 },
    { id: 8, name: "Aswan", isLiked: false, stars: 4 },
    { id: 9, name: "Hurghada", isLiked: false, stars: 5 },
    { id: 10, name: "Port Said", isLiked: false, stars: 2 },
    { id: 11, name: "Marsa Alam", isLiked: false, stars: 3 },
    { id: 12, name: "Taba", isLiked: false, stars: 4 },
    { id: 13, name: "Suez", isLiked: false, stars: 2 },
    { id: 14, name: "Ismailia", isLiked: false, stars: 4 },
    { id: 15, name: "Gouna", isLiked: false, stars: 5 },
  ]);

  const toggleLike = (id) => {
    setCities((prevCities) =>
      prevCities.map((city) =>
        city.id === id ? { ...city, isLiked: !city.isLiked } : city
      )
    );
  };

  const handleStarClick = (id, stars) => {
    setCities((prevCities) =>
      prevCities.map((city) => (city.id === id ? { ...city, stars } : city))
    );
  };

  const renderStars = (id, stars) => {
    const totalStars = 5;
    return (
      <div className="flex space-x-1 mt-2">
        {[...Array(totalStars)].map((_, index) => (
          <span
            key={index}
            className={`text-lg cursor-pointer transition ${
              index < stars ? "text-yellow-400" : "text-gray-300 hover:text-yellow-400"
            }`}
            onClick={() => handleStarClick(id, index + 1)}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollLeft += direction * scrollAmount;
    }
  };

  return (
    <section className="mb-12">
      <h2 className="text-start text-2xl font-bold mb-6">
        <Link className="main hover:text-[#4f9ed2] font-bold" to="/Home/cities">
          Explore Cities
        </Link>
      </h2>

      <div ref={scrollContainerRef} className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {cities.map((city) => (
          <div
            key={city.id}
            className="min-w-[250px] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative">
              <img
                src="https://th.bing.com/th/id/OIP.DSPmfqu7bA9qnl-nrZUKMQHaFH?rs=1&pid=ImgDetMain"
                alt={city.name}
                className="w-full h-40 object-cover"
              />
              <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md" onClick={() => toggleLike(city.id)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill={city.isLiked ? "red" : "none"}
                  viewBox="0 0 24 24"
                  stroke="red"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  />
                </svg>
              </button>
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-gray-800">{city.name}</h3>
              {renderStars(city.id, city.stars)}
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
            {"<"}
          </button>
          <button
            className="w-12 h-12 flex justify-center items-center rounded-full bg-[#46a0db] text-white shadow-lg hover:bg-[#275878] transition duration-300"
            style={{ boxShadow: "0 4px 16px rgba(70, 160, 219, 0.5)" }}
            onClick={() => handleScroll(1)}
          >
            {">"}
          </button>
        </div>
      </div>
    </section>
  );
}
