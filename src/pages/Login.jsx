import React from "react";

const Login = () => {
  const handleFacebookLogin = () => {
    alert("Login with Facebook");
  };

  const handleGoogleLogin = () => {
    alert("Login with Google");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
          Login
        </h2>

        <form action="#" method="POST" className="space-y-4">
          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-left text-sm">
            <a href="#" className="text-blue-600 hover:underline">
              Forgotten Password?
            </a>
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input type="checkbox" id="remember" name="remember" className="mr-2" />
            <label htmlFor="remember" className="text-sm text-gray-600">
              Remember me
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-900 transition duration-200"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-t border-gray-300" />
          <span className="mx-2 text-sm text-gray-400">or</span>
          <hr className="flex-grow border-t border-gray-300" />
        </div>

        {/* Social Login Buttons */}
        <div className="space-y-2">
          <button
            onClick={handleFacebookLogin}
            className="w-full flex items-center justify-center gap-2 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 5.004 3.657 9.128 8.438 9.876v-6.987h-2.54V12h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.772-1.63 1.562V12h2.773l-.443 2.889h-2.33v6.987C18.343 21.128 22 17.004 22 12z" />
            </svg>
            Login with Facebook
          </button>

          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-100"
          >
            <svg className="w-5 h-5" viewBox="0 0 533.5 544.3">
              <path
                fill="#4285F4"
                d="M533.5 278.4c0-17.6-1.4-34.7-4.2-51.1H272v96.8h146.9c-6.3 33.9-25.2 62.6-53.7 81.9v68.2h86.9c50.8-46.8 81.4-115.7 81.4-195.8z"
              />
              <path
                fill="#34A853"
                d="M272 544.3c72.9 0 134.1-24.2 178.7-65.9l-86.9-68.2c-24.1 16.2-54.9 25.6-91.8 25.6-70.7 0-130.7-47.7-152.1-111.8H30.3v70.2c44.9 88.5 137.8 150.1 241.7 150.1z"
              />
              <path
                fill="#FBBC05"
                d="M119.9 323.9c-10.1-30.3-10.1-62.9 0-93.2v-70.2H30.3c-30.3 60.7-30.3 132.7 0 193.4l89.6-70z"
              />
              <path
                fill="#EA4335"
                d="M272 107.7c39.6 0 75.2 13.6 103.1 40.4l77.2-77.2C406 24.2 344.9 0 272 0 168.1 0 75.2 61.6 30.3 150.1l89.6 70c21.4-64.1 81.4-111.8 152.1-111.8z"
              />
            </svg>
            Login with Google
          </button>
        </div>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Register here
          </a>
        </p>
        <br />
        <br />
      </div>
    </div>
  );
};

export default Login;
