import { useState } from "react";
import { useNavigate } from "react-router-dom"; // تعديل الاستيراد
import { loginApi } from "../../api/endPints";
import imgLogin from "../../assets/imgLogin.jpg";
import Logo from "../../assets/Logo.jpg";

function Login() {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [RememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const loginData = { Email, Password, RememberMe };
      const response = await loginApi(loginData);

      const successMessage =response.message || response?.message || "Login successful";
      setMessage(successMessage);

      if (response) {
        navigate("Home");
      }
    } catch (error) {
      setMessage(error.message || "Login failed");
    }
  };
  return (
    <div>
      {/* logo */}
      <div className="flex items-center gap-2 m-4 mb-12 h-full w-full">
        <img src={Logo} alt="Logo" className="w-6 h-8" />
        <h1 className="text-3xl font-bold text-[#4f9ed2]">Guide To Egypt</h1>
      </div>

      {/* remender page */}

      <div className="flex flex-col md:flex-row justify-around  h-[545px] md:h-[600px]">
        <div className="flex flex-col border border-gray-300 shadow-lg rounded-lg items-center md:w-[35%] p-6 md:mr-48 md:p-12  h-full">
          <h2 className="text-4xl font-bold text-black mb-2 text-center">
            Hi There!
          </h2>
          <p className="text-gray-700 mb-6 text-center">
            Welcome to Guide to Egypt
          </p>

          <div className="flex gap-4 w-full max-w-md mb-6">
            <button className="flex-1 bg-white text-black py-2 rounded-lg shadow hover:bg-[#46a0db] transition">
              <span className="flex items-center justify-center gap-2">
                <img
                  src="https://img.icons8.com/color/50/000000/google-logo.png"
                  alt="Google"
                />
                Google
              </span>
            </button>
            <button className="flex-1 bg-white  text-black py-2 rounded-lg shadow hover:bg-[#46a0db] transition">
              <span className="flex items-center justify-center gap-2">
                <img
                  src="https://img.icons8.com/ios-filled/50/3b5998/facebook-new.png
"
                  alt="Facebook"
                />
                Facebook
              </span>
            </button>
          </div>
          <div className="flex items-center w-full max-w-md mb-4">
            <hr className="border-gray-400 flex-grow" />
            <span className="mx-4 text-gray-500">Or</span>
            <hr className="border-gray-400 flex-grow" />
          </div>

          <form className="w-full max-w-md" onSubmit={handleSubmit}>
            <input
              type="email"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Your email"
              className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Password"
              className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            {/* Remember Me */}
            <div className="flex items-center mt-4 ">
              <input
                type="checkbox"
                checked={RememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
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
            <a
              href="/ForgetPassward"
              className="text-[#8eafc6] text-sm mb-4 block text-right hover:underline"
            >
              Forget your password?
            </a>
            <button
              type="submit"
              className="w-full bg-[#46a0db] text-white py-4 rounded-lg shadow-lg hover:bg-[#3694c7] transition"
            >
              Log in
            </button>
          </form>
          {message && <p>{message}</p>}
          <p className="text-gray-600 mt-6 text-center">
            Don’t have an account?{" "}
            <a href="/SignUp" className="text-[#8eafc6] hover:underline">
              Sign up
            </a>
          </p>
        </div>

        <div className="hidden md:block  relative  bg-amber-950-400 md:w-[38%]  h-full ">
          <img src={imgLogin} alt="Travel" className="w-full h-full" />
        </div>
      </div>
    </div>
  );
}

export default Login;
