import Description from "./Description"
import Reviews from "./Reviews"

const MainTourGuide = () => {
  return (
    <div>
       <div className="relative h-screen">
              <img
                src={"https://img.freepik.com/premium-photo/hypostyle-hall-temple-with-massive-columns-intricate-carvings-illustration-photo_962764-121431.jpg"}
                alt=""
                className="absolute inset-0 w-full h-full object-cover z-0"
              />
              <div className="absolute inset-0 z-10"></div>{" "}
              {/* Darker overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-20 px-4">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {"Ahmed Mostafa".split("").map((char, i) => (
                    <span
                      key={i}
                      className="opacity-0 animate-fade-in"
                      style={{
                        animationDelay: `${i * 0.1}s`,
                        animationFillMode: "forwards",
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </h1>
                <p className="max-w-xl text-sm md:text-base mb-6">
                  Experience luxury and comfort by the Nile. Grand Nile Hotel offers
                  spacious rooms, fine dining, and stunning views of the pyramids.
                  Book now and enjoy a stay like no other.
                </p>
                <div className="flex gap-4">
                  <button className="text-2xl bg-[#2f6d9f] shadow-lg hover:bg-[#24577f] text-white px-10 py-2 rounded-md flex items-center gap-4">
                  Hire now
                  </button>
                  <button className="bg-transparent relative text-2xl border border-white text-white px-10 py-2 rounded-md flex items-center gap-4 overflow-hidden group">
                    <span className="absolute bottom-0 left-[-10%] w-[120%] h-full bg-[#24577f] transform -skew-x-12 scale-x-0 origin-bottom-left transition-transform duration-700 ease-out group-hover:scale-x-100 z-0"></span>
                    <span className="relative z-10">location</span>
                  </button>
                </div>
              </div>
            </div>
       <Description/> 
       <Reviews/>
      
    </div>
  )
}

export default MainTourGuide
