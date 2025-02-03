import { useState } from "react";

const ContentChooseYourPlan = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [price, setPrice] = useState(500);
  const plans = Array(20).fill({
    id: 1,
    title: "Egypt Through The Ages",
    category: "Travel",
    price: "$500",
    imgUrl: "https://th.bing.com/th/id/R.b506d477db86338c84a7b5009b536413?rik=KD%2b9Hsg1DXII1g&riu=http%3a%2f%2freachdev.com%2fwp-content%2fuploads%2f2014%2f11%2fplanning-graphic.jpg&ehk=gDP6fugluYn%2bZ49af5p%2fDVAQo8yaTHlaISD%2fz2Y8wRs%3d&risl=&pid=ImgRaw&r=0",
  });

  return (
    <section className="mb-12 p-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="main cursor-pointer text-2xl  hover:text-[#4f9ed2] font-bold ">Choose Your Plan</h2>
        <div className="flex items-center gap-4">
          <span>Price</span>
          <input
            type="range"
            min="100"
            max="1000"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="cursor-pointer"
          />
          <span>{price}$</span>
        </div>
        <select
          className="border rounded-lg p-2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        >
          <option value="">Category</option>
          <option value="Travel">Travel</option>
          <option value="Luxury">Luxury</option>
        </select>
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-y-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative">
              <img
                src={plan.imgUrl}
                alt="Plan"
                className="w-full h-48 object-cover" // تعديل حجم الصورة
              />
              <button className="absolute top-2 right-2 text-black text-2xl">❤</button>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold">{plan.title}</h3>
              <p className="text-gray-600 text-sm mb-2">🕒 1-Day Plane ✈️ Tour Guide</p>
              <span className="text-lg font-bold">{plan.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContentChooseYourPlan;
