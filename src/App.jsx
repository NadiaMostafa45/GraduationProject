import './App.css';
import './index.css';
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import SignUp from './pages/signup/SignUp';
import SignUpTour from './pages/signup/SignUpTour';
function App() {
console.log("hello");
  return (
    <>
    
        <Routes>
         
          <Route
            path="/"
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
       
       </Routes>
  
    </>
  )
}

export default App