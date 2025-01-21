import { useState } from "react";
import { useNavigate } from "react-router-dom";
import imgSignUp from "../../assets/SignUp.jpg";
import Logo from "../../assets/Logo.jpg";
import { registerApi } from "../../api/endPints"; // Make sure the registerApi endpoint exists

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
      setMessage(response.message); // Success message
      navigate("/");
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Registration Failed";
      setMessage(errorMessage); // Display the error message received from the API
    }
  };

  return (
    <div className="flex flex-col  h-screen w-full p-8">
      {/* Logo Section */}
      <div className="flex gap-2 ">
        <img src={Logo} alt="Logo" className="w-6 h-8" />
        <h1 className="text-3xl font-bold text-[#4f9ed2] mb-4">Guide To Egypt</h1>
      </div>

      {/* SignUp Form Section */}
      <div className="flex w-full justify-around">
        <div className="flex flex-col md:flex-row items-center w-full">
          {/* Form Section */}
          <div className="flex flex-col border border-gray-300 shadow-lg rounded-lg items-center w-full md:w-[60%] p-3">
            <h2 className="text-2xl font-bold text-black mb-3 text-center">
              Create an Account
            </h2>
            <p className="text-gray-700 mb-4 text-center">
              Enter details to sign up for Guide to Egypt
            </p>

            {/* SignUp Form */}
            <form className="w-full max-w-md" onSubmit={handleSubmit}>
              <input
                type="text"
                name="UserName"
                value={formData.UserName}
                onChange={handleChange}
                placeholder="User Name"
                className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <input
                  type="text"
                  name="FirstName"
                  value={formData.FirstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <input
                  type="text"
                  name="LastName"
                  value={formData.LastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <input
                  type="tel"
                  name="PhoneNumber"
                  value={formData.PhoneNumber}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <input
                  type="number"
                  name="Age"
                  value={formData.Age}
                  onChange={handleChange}
                  placeholder="Age"
                  className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <input
                  type="text"
                  name="Country"
                  value={formData.Country}
                  onChange={handleChange}
                  placeholder="Country"
                  className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <select
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                  className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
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
                placeholder="Email"
                className="w-full px-3 py-3 mt-2 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <input
                type="password"
                name="Password"
                value={formData.Password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-3 py-3 mt-2 mb-2 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <div className="grid grid-cols-2 gap-2 mb-2">
                <label className="text-sm flex items-center">Upload Your Photo</label>
                <input
                  type="file"
                  name="ProfilePhoto"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-sm flex items-center">Upload Your CV</label>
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
                className="w-full bg-[#46a0db] text-white py-3 text-base rounded-md shadow-md hover:bg-[#3694c7] transition mt-4"
              >
                Sign up
              </button>
            </form>

            <p className="text-gray-600 mt-4 text-center">
              Already have an account?{" "}
              <a href="/" className="text-[#8eafc6] hover:underline">
                Log in
              </a>
            </p>
            {message && <p className="text-center mt-4 text-green-500">{message}</p>}
          </div>
        </div>

        {/* Image Section */}
        <div className="hidden md:block md:w-[60%] h-full">
          <img
            src={imgSignUp}
            alt="Cairo View"
            className="rounded-lg w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default SignUpTour;
