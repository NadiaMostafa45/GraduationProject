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

  // Handle input changes (both text and file)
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

  // Handle form submission to call the API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      // Append form data to FormData object
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      // Call the API to register the user
      const response = await registerApi(data);
      setMessage(response.message);

      navigate("/");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="flex flex-col mt-2 h-screen w-full">
      {/* Logo Section */}
      <div className="flex gap-2 mb-12">
        <img src={Logo} alt="Logo" className="w-6 h-8" />
        <h1 className="text-3xl font-bold text-[#4f9ed2]">Guide To Egypt</h1>
      </div>

      {/* SignUp Form Section */}
      <div className="flex w-full justify-around p-4 md:p-4 lg:p-12 h-[545px] md:h-[680px]">
        <div className="flex flex-col md:flex-row items-center w-full">
          {/* Form Section */}
          <div className="flex flex-col border border-gray-300 shadow-lg rounded-lg items-center w-full max-w-7xl md:w-[60%] h-[100%] p-6 md:p-6">
            <h2 className="text-3xl font-bold text-black mb-4 text-center">
              Create an Account
            </h2>
            <p className="text-gray-700 mb-6 text-center">
              Enter details to sign up for Guide to Egypt
            </p>

            {/* SignUp Form */}
            <form className="w-full max-w-md" onSubmit={handleSubmit}>
              {/* User Name */}
              <input
                type="text"
                name="UserName"
                value={formData.UserName}
                onChange={handleChange}
                placeholder="User Name"
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* First Name */}
                <input
                  type="text"
                  name="FirstName"
                  value={formData.FirstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Last Name */}
                <input
                  type="text"
                  name="LastName"
                  value={formData.LastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Phone Number */}
                <input
                  type="tel"
                  name="PhoneNumber"
                  value={formData.PhoneNumber}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Age */}
                <input
                  type="number"
                  name="Age"
                  value={formData.Age}
                  onChange={handleChange}
                  placeholder="Age"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Country */}
                <input
                  type="text"
                  name="Country"
                  value={formData.Country}
                  onChange={handleChange}
                  placeholder="Country"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Gender */}
                <select
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  <option value="" disabled selected>
                    Gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              {/* Email */}
              <input
                type="email"
                name="Email"
                value={formData.Email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-4 py-3 mt-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              />

              {/* Password */}
              <input
                type="password"
                name="Password"
                value={formData.Password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-3 mt-4 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              />

              {/* Upload Profile Picture */}
              <div className="grid grid-cols-2 mb-3">
                <div className="flex items-center">
                  <span>Upload Your Photo</span>
                </div>
                <input
                  type="file"
                  name="ProfilePhoto"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* Upload Your CV */}
              <div className="grid grid-cols-2">
                <div className="flex items-center">
                  <span>Upload Your CV</span>
                </div>
                <input
                  type="file"
                  name="CvDocument"
                  accept="application/pdf, image/*"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#46a0db] text-white py-3 rounded-lg shadow-lg hover:bg-[#3694c7] transition mt-6"
              >
                Sign up
              </button>
            </form>

            {/* Footer */}
            <p className="text-gray-600 mt-6 text-center">
              Already have an account?{" "}
              <a href="/" className="text-[#8eafc6] hover:underline">
                Log in
              </a>
            </p>

            {/* Show message */}
            {message && (
              <p className="text-center mt-4 text-green-500">{message}</p>
            )}
          </div>
        </div>

        {/* Image Section */}
        <div className="hidden md:block md:w-[60%]">
          <img
            src={imgSignUp}
            alt="Cairo View"
            className="rounded-lg md:w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default SignUpTour;
