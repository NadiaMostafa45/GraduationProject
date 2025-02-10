import { useState, useEffect } from "react";
import { DescoverApi } from "../../api/endPints";

const ContentDiscover = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [likedPlaces, setLikedPlaces] = useState({});
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const data = await DescoverApi();
        console.log("Fetched places data:", data.places);

        if (data && Array.isArray(data.places)) {
          const baseUrl = "http://localhost:5185";

          const cleanedData = data.places.map((place) => ({
            id: place.id || Math.random().toString(36).substr(2, 9),
            name: place.name?.replace(/\\|"/g, "") || "Unknown Place",
            type: place.type?.replace(/\\|"/g, "") || "Unknown Type",
            location: place.location?.replace(/\\|"/g, "") || "Unknown Location",
            rating: place.rating || 0,
            thumbnailUrl: place.thumbnailUrl
              ? place.thumbnailUrl.startsWith("http")
                ? place.thumbnailUrl
                : `${baseUrl}${place.thumbnailUrl}`
              : "/default-image.png",
          }));

          setPlaces(cleanedData);
        } else {
          setPlaces([]);
        }
      } catch (err) {
        console.error("Error fetching places:", err);
        setError(err.message || "Something went wrong!");
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  const toggleLike = (id) => {
    setLikedPlaces((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleStarClick = (id, stars) => {
    setRatings((prev) => ({ ...prev, [id]: stars }));
  };

  const renderStars = (id, stars) => {
    const totalStars = 5;
    return (
      <div className="flex">
        {[...Array(totalStars)].map((_, index) => (
          <span
            key={index}
            className={`cursor-pointer ${index < (ratings[id] || stars) ? "text-yellow-400" : "text-gray-300"}`}
            onClick={() => handleStarClick(id, index + 1)}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const filteredItems = places.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="mb-12 p-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="main cursor-pointer text-2xl hover:text-[#4f9ed2] font-bold">
          Discover
        </h2>
        <input
          type="text"
          placeholder="Search by name..."
          className="px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : filteredItems.length === 0 ? (
        <p className="text-center text-gray-500">No places found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="min-w-[150px] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 hover:scale-105"
            >
              <div className="relative">
                <img
                  src={item.thumbnailUrl}
                  alt={item.name}
                  className="w-full h-40 object-cover"
                />
                <p className="absolute bottom-2 left-2 text-white px-3 py-1 rounded text-sm flex items-center space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="1em"
                    height="1em"
                  >
                    <path
                      fill="white"
                      fillRule="evenodd"
                      d="M11.906 1.994a8 8 0 0 1 8.09 8.421a8 8 0 0 1-1.297 3.957a1 1 0 0 1-.133.204l-.108.129q-.268.365-.573.699l-5.112 6.224a1 1 0 0 1-1.545 0L5.982 15.26l-.002-.002a18 18 0 0 1-.309-.38l-.133-.163a1 1 0 0 1-.13-.202a7.995 7.995 0 0 1 6.498-12.518ZM15 9.997a3 3 0 1 1-5.999 0a3 3 0 0 1 5.999 0"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                  <span className="text-sm">{item.location}</span>
                </p>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  {renderStars(item.id, item.rating)}
                  <button
                    className="bg-white w-10 h-10 rounded-full"
                    onClick={() => toggleLike(item.id)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill={likedPlaces[item.id] ? "red" : "none"}
                      viewBox="0 0 24 24"
                      stroke="red"
                      className="flex w-5 h-5 justify-center"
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
                <h3 className="text-lg font-semibold text-gray-800 text-center">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ContentDiscover;
