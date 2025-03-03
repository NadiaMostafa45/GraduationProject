import "./App.css";
import "./index.css";
import { Routes, Route, Outlet } from "react-router-dom";
import Login from "./pages/login/Login";

import SignUp from "./pages/signup/SignUpTour";
import ForgetPassward from "./pages/verification/ForgetPassward";
import CreateNewPassward from "./pages/verification/CreateNewPassward";
import VerificationPage from "./pages/verification/Verify";
import Header from "./utils/layout/Header";
import Footer from "./utils/layout/Footer";
import ContentDiscover from "./pages/home/ContentDiscover";
import ContentExploreCities from "./pages/home/ContentExploreCities";
import ContentChooseYourPlan from "./pages/home/ContentChooseYourPlan";
import ContentTourGuide from "./pages/home/ContentTourGuide";
import HomeContent from "./pages/home/HomeContent/HomeContent";
import ContentHotels from "./pages/home/ContentHotels"
import ContentRestaurants from "./pages/home/ContentRestaurants";
function LayoutWithHeaderFooter() {
  return (
    <>
      <Header />
      <main className="mt-20 min-h-[100vh]">
        <Outlet /> 
      </main>
      <Footer />
    </>
  );
}

function App() {
  console.log("App Loaded");

  return (
    <Routes>
    
      <Route path="/" element={<Login />} />
     
      <Route path="SignUp" element={<SignUp />} />
      <Route path="ForgetPassward" element={<ForgetPassward />} />
      <Route path="CreateNewPassward" element={<CreateNewPassward />} />
      <Route path="Verify" element={<VerificationPage />} />

     
      <Route element={<LayoutWithHeaderFooter />}>
        <Route path="/Home" element={<HomeContent />} />
        <Route path="/Home/discover" element={<ContentDiscover />} />
        <Route path="/Home/cities" element={<ContentExploreCities />} />
        <Route path="/Home/Hotels" element={<ContentHotels />} />
        <Route path="/Home/plans" element={<ContentChooseYourPlan />} />
        <Route path="/Home/Restaurants" element={<ContentRestaurants />} />
        <Route path="/Home/tour-guide" element={<ContentTourGuide />} />
      </Route>
    </Routes>
  );
}

export default App;
