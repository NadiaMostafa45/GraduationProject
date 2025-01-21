import ChooseYourPlan from "./ChooseYourPlan";
import Discover from "./Discover";
import ExploreCities from "./ExploreCities";
import TourGuide from "./TourGuide";

const HomeContent = () => {
 

  return (
    <div className="container mx-auto p-6 mt-16">
      {/* Discover Section */}
      <Discover />

      {/* Explore Cities Section */}
    <ExploreCities/>

      {/* Choose Your Plan Section */}
     <ChooseYourPlan/>
      {/* Tour Guide Section */}
      <TourGuide/>
    
    </div>
  );
};

export default HomeContent;
