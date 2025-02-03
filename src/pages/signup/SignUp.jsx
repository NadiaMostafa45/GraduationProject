import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/Logo.jpg";
import BackgroundVideo from "../../assets/BackgroundVideo.mp4";

export default function SignUp() {
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Age, setAge] = useState("");
  const [Gender, setGender] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null); 
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0]; 
    if (file) {
      setImage(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    
      if (!image) {
        setMessage("Please upload a profile picture.");
        return;
      }

      const formData = new FormData();
      formData.append("firstName", FirstName);
      formData.append("lastName", LastName);
      formData.append("age", Age);
      formData.append("gender", Gender);
      formData.append("email", Email);
      formData.append("password", Password);
      formData.append("profileImage", image);

      console.log("Form Data Submitted:", formData);

      setMessage("Signup successful!");
      navigate("/");
    } catch (error) {
      setMessage(error.message || "Signup failed");
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen">
      <video
        className="absolute top-0 left-0 w-full h-screen object-cover -z-10"
        autoPlay
        loop
        muted
      >
        <source src={BackgroundVideo} type="video/mp4" />
      </video>

      <div className="absolute top-6 left-6 flex items-center gap-3">
        <img src={Logo} alt="Logo" className="w-8 h-8" />
        <h1 className="text-3xl font-bold text-white">Guide To Egypt</h1>
      </div>

      <div className="bg-white bg-opacity-25 backdrop-blur-lg shadow-lg rounded-xl p-8 md:p-10 flex flex-col items-center w-full max-w-lg">
        <h2 className="text-4xl font-bold text-white mb-3 text-center">
          Sign Up
        </h2>
        <p className="text-gray-200 text-center mb-5 text-lg">
          Create your account now
        </p>

        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-5 flex items-center gap-6">
           
            <div className="bg-white rounded-full w-16 h-16 overflow-hidden">
              {image && (
                <img
                  src={URL.createObjectURL(image)}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

          
            <div className="relative border border-gray-300 rounded-lg  bg-opacity-80 cursor-pointer bg-[#46a0db]">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                required
                className="w-full h-full opacity-0 absolute top-0 left-0 cursor-pointer"
              />
              <div className="flex px-4 py-3 rounded-full text-white text-center justify-center h-10 hover:bg-[#3694c7]">Upload Photo</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <input
              type="text"
              value={FirstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              placeholder="First Name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="text"
              value={LastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              placeholder="Last Name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <input
              type="number"
              value={Age}
              onChange={(e) => setAge(e.target.value)}
              required
              placeholder="Age"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
            <select
              value={Gender}
              onChange={(e) => setGender(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            >
              <option value="" disabled>
                Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <input
            type="email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Email"
            className="w-full px-4 py-3 mb-5 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="password"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Password"
            className="w-full px-4 py-3 mb-5 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
          />

          <button
            type="submit"
            className="w-full rounded-full bg-[#46a0db] text-white py-4 shadow-md hover:bg-[#3694c7] transition text-lg"
          >
            Sign up
          </button>

          {message && <p className="mt-3 text-center text-white">{message}</p>}
        </form>
        <div className="flex">
       <span className="text-white text-lg">Want to be a Tour Guide? </span> <a href="SignUpTour" className=" text-[#cce7ff] hover:underline">Sign Up</a>
        </div>
      </div>
    </div>
  );
}
