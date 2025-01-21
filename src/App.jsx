import "./App.css";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import SignUp from "./pages/signup/SignUp";
import SignUpTour from "./pages/signup/SignUpTour";
import ForgetPassward from "./pages/verification/ForgetPassward";
import CreateNewPassward from "./pages/verification/CreateNewPassward";
import VerificationPage from "./pages/verification/Verify";
import Header from "./utils/layout/Header";
import Footer from "./utils/layout/Footer";
import HomeContent from "./pages/home/HomeContent/HomeContent";
// import ContentDiscover from "./pages/home/ContentDiscover";
// import ContentExploreCities from "./pages/home/ContentExploreCities";
// import ContentChooseYourPlan from "./pages/home/ContentChooseYourPlan";
// import ContentTourGuide from "./pages/home/ContentTourGuide";
function App() {
  console.log("hello");
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="SignUp" element={<SignUp />} />
        <Route path="SignUpTour" element={<SignUpTour />} />
        <Route path="ForgetPassward" element={<ForgetPassward />} />
        <Route path="CreateNewPassward" element={<CreateNewPassward />} />
        <Route path="Verify" element={<VerificationPage />} />

        <Route
          path="Home"
          element={
            <div>
              <Header />
              <HomeContent />
             
              <Footer />
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;
