import './App.css';
import './index.css';
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import SignUp from './pages/signup/SignUp';
import SignUpTour from './pages/signup/SignUpTour';
import ForgetPassward from './pages/verification/ForgetPassward';
import CreateNewPassward from './pages/verification/CreateNewPassward';
import VerificationPage from './pages/verification/Verify';
function App() {
console.log("hello");
  return (
    <>
    
        <Routes>
         
          <Route
            path="/oo"
            element={<Login />}
          />
      
        <Route
            path="SignUp"
            element={<SignUp />}
          />
          <Route
            path="SignUpTour"
            element={<SignUpTour />}
          />
          <Route
            path="/"
            element={<ForgetPassward />}
          />
          <Route
            path="/oooddd"
            element={<CreateNewPassward />}
          />
            <Route
            path="/"
            element={<VerificationPage/>}
          />
       
       </Routes>
  
    </>
  )
}

export default App