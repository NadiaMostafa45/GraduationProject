import imgSignUp from "../../assets/SignUp.jpg";
import Logo from "../../assets/Logo.jpg";

function SignUp() {
  return (
    <div className="flex flex-col mt-2  h-screen w-full">
      {/* Logo Section */}
      <div className="flex  gap-2  mb-2 ">
        <img src={Logo} alt="Logo" className="w-6 h-8" />
        <h1 className="text-3xl font-bold text-[#4f9ed2]">Guide To Egypt</h1>
      </div>

      {/* Remender page */}
      <div className="flex  w-full justify-around p-4 md:p-4 lg:p-12  h-[545px] md:h-[680px] ">
        <div className="flex flex-col md:flex-row items-center w-full ">
          {/* Form Section */}
          <div className="flex  flex-col border border-gray-300 shadow-lg rounded-lg items-center w-full max-w-6xl md:w-[55%] p-6 md:p-6">
            <h2 className="text-3xl font-bold text-black mb-4 text-center">
              Create an Account
            </h2>
            <p className="text-gray-700 mb-6 text-center">
              Enter details to sign up Guide to Egypt
            </p>

            {/* Signup Form */}
            <form className="w-full max-w-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* First Name */}
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Last Name */}
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Age */}
                <input
                  type="number"
                  placeholder="Age"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />

                {/* Gender */}
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300">
                  <option value="" disabled selected>
                    Gender
                  </option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Email */}
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 mt-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              />

              {/* Password */}
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 mt-4 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              {/* Upload Profile Picture */}
             <div className="grid grid-cols-2 ">
              <div className="flex items-center">
                <span>Upload Your Photo</span>
                </div>
              <input
                type="file"
                accept="image/*"
                className=" w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              </div>

              {/* Remember Me */}
              <div className="flex items-center mt-4 ">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-blue-500 bg-blue-400 rounded text-white"
                />
                <label
                  htmlFor="remember"
                  className="ml-2 text-gray-600 text-sm select-none"
                >
                  Remember me?
                </label>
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
              Want to be a Tour Guide?{" "}
              <a href="/SignUpTour" className="text-[#8eafc6] hover:underline">
                Create a Tour Guide Account
              </a>
            </p>
          </div>
        </div>
        {/* Image Section */}
        <div className="hidden md:block md:w-[60%]">
          <img
            src={imgSignUp}
            alt="Cairo View"
            className="rounded-lg md:w-full h-full  "
          />
        </div>
      </div>
    </div>
  );
}

export default SignUp;
