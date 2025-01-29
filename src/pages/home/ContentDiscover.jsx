import { useState } from "react";

const ContentDiscover = () => {
  const [searchTerm, setSearchTerm] = useState(""); // حالة لحفظ النص الذي أدخله المستخدم
  const items = [
    { id: 1, name: "Pyramids", location: "Giza, Egypt" },
    { id: 2, name: "Great Wall", location: "China" },
    { id: 3, name: "Taj Mahal", location: "India" },
    { id: 4, name: "Eiffel Tower", location: "Paris, France" },
    { id: 5, name: "Statue of Liberty", location: "New York, USA" },
    { id: 6, name: "Colosseum", location: "Rome, Italy" },
    { id: 7, name: "Machu Picchu", location: "Peru" },
    { id: 8, name: "Christ the Redeemer", location: "Brazil" },
    { id: 9, name: "Petra", location: "Jordan" },
    { id: 10, name: "Angkor Wat", location: "Cambodia" },
  ];

 
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="mb-12 p-10">
    
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Discover</h2>
        <input
          type="text"
          placeholder="Search by name..."
          className="px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="min-w-[150px] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative">
              <img
                src="https://th.bing.com/th/id/OIP.zoMlxTfEqb0TH1AicPl6JQHaE8?w=1200&h=800&rs=1&pid=ImgDetMain"
                alt={item.name}
                className="w-full h-40 object-cover" // تصغير ارتفاع الصورة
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
                <div className="flex items-center">
                  <span className="text-yellow-400 text-sm">★ ★ ★ ★ ★</span>
                  <span className="ml-1 text-xs text-gray-600">4.3</span>
                </div>
                <button className="bg-white w-8 h-8 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="red"
                    viewBox="0 0 24 24"
                    className="flex w-4 h-4 justify-center"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>
              <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContentDiscover;
