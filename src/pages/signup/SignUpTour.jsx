import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/Logo.jpg";
import { registerApi } from "../../api/endPints";
import BackgroundVideo from "../../assets/BackgroundVideo.mp4"; // استيراد الفيديو

function SignUpTour() {
  const [formData, setFormData] = useState({
    UserName: "",
    Email: "",
    Password: "",
    FirstName: "",
    LastName: "",
    Age: "",
    PhoneNumber: "",
    Gender: "",
    Country: "",
    ProfilePhoto: null,
    CvDocument: null,
  });
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  // دالة تحديث بيانات النموذج
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prevData) => ({
        ...prevData,
        [name]: files[0],
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      const response = await registerApi(data);
      setMessage(response.message); 
      navigate("/");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Registration Failed";
      setMessage(errorMessage); 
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

    
      <div className="absolute top-0 left-0 w-full h-screen bg-black opacity-50"></div>

  
      <div className="absolute top-6 left-6 flex items-center gap-3 z-10">
        <img src={Logo} alt="Logo" className="w-8 h-8" />
        <h1 className="text-3xl font-bold text-white">Guide To Egypt</h1>
      </div>
      <div>
      <div
        className=" bg-opacity-25  rounded-xl  flex flex-col items-center w-full max-w-xl relative z-10"
      
      >

      <h2 className="text-4xl font-bold text-white mb-3 text-center">
          Create an Account
        </h2>
        <p className="text-gray-200 text-center mb-5 text-lg">
          Enter details to sign up for Guide to Egypt
        </p>
        </div>
      <div
        className="bg-white bg-opacity-25 backdrop-blur-lg shadow-lg rounded-xl p-6 md:p-8 flex flex-col items-center w-full max-w-xl relative z-10"
        style={{ maxHeight: "95vh", minHeight: "75vh" }}
      >
        

        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-5 flex items-center gap-4">
            <div className="bg-white rounded-full w-14 h-14 overflow-hidden">
              {formData.ProfilePhoto && (
                <img
                  src={URL.createObjectURL(formData.ProfilePhoto)}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="relative border border-gray-300 rounded-lg bg-opacity-80 cursor-pointer bg-[#46a0db]">
              <input
                type="file"
                accept="image/*"
                name="ProfilePhoto"
                onChange={handleChange}
                className="w-full h-full opacity-0 absolute top-0 left-0 cursor-pointer"
              />
              <div className="flex px-3 py-2 rounded-full text-white text-center justify-center hover:bg-[#3694c7]">
                Upload Photo
              </div>
            </div>
          </div>

          <input
            type="text"
            name="UserName"
            value={formData.UserName}
            onChange={handleChange}
            placeholder="User Name"
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="FirstName"
              value={formData.FirstName}
              onChange={handleChange}
              required
              placeholder="First Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="text"
              name="LastName"
              value={formData.LastName}
              onChange={handleChange}
              required
              placeholder="Last Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="tel"
              name="PhoneNumber"
              value={formData.PhoneNumber}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="number"
              name="Age"
              value={formData.Age}
              onChange={handleChange}
              placeholder="Age"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
          </div>

         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="Country"
              value={formData.Country}
              onChange={handleChange}
              placeholder="Country"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            />
            <select
              name="Gender"
              value={formData.Gender}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
            >
              <option value="" disabled>
                Gender
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <input
            type="email"
            name="Email"
            value={formData.Email}
            onChange={handleChange}
            required
            placeholder="Email"
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="password"
            name="Password"
            value={formData.Password}
            onChange={handleChange}
            required
            placeholder="Password"
            className="w-full px-4 py-2 mb-5 border border-gray-300 rounded-lg bg-white bg-opacity-80 focus:ring-2 focus:ring-blue-300"
          />

      
          <div className="grid grid-cols-2 gap-2 mb-5">
            <label className="text-sm text-white">Upload Your CV</label>
            <input
              type="file"
              name="CvDocument"
              accept="application/pdf, image/*"
              onChange={handleChange}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#46a0db] text-white py-3 shadow-md hover:bg-[#3694c7] transition text-lg"
          >
            Sign up
          </button>

          {message && <p className="mt-3 text-center text-white">{message}</p>}
       <span className="text-white"> Don’t have an account?{" "}</span>  
          <a href="/SignUp" className="text-[#cce7ff] hover:underline">
            Sign up
          </a>
        </form>
      </div>
    </div>
    </div>
  );
}

export default SignUpTour;
