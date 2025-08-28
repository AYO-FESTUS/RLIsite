import React, { useState } from "react";

const Donation = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    home: "",
    occupation: "",
    gender: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Form submitted successfully!");
  };

  // Handle reset
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      country: "",
      home: "",
      occupation: "",
      gender: "",
    });
  };

  return (
    <main className="min-h-screen bg-gray-100 text-gray-800 flex items-center justify-center px-4 py-10">
      <div className="max-w-xl w-full bg-white p-6 rounded-md shadow-md">
        <h1 className="text-2xl font-bold text-center text-blue-900 mb-4">
          RISE Leadership Institute
          <br /> 
           (RLI)
        </h1>
        <p className="text-center mb-2">
          A transformative institute equipping visionary leaders with clarity,
          strategy, and the tools to rise with purpose and build lasting impact
          in today’s world.
        </p>
        <p className="text-center mb-6 text-sm text-blue-900">
          Fill in the information carefully
        </p>

        <form onSubmit={handleSubmit}>
          <h2 className="text-lg font-semibold mb-4">Personal Details</h2>

          {/* Name */}
          <label htmlFor="name" className="block font-semibold mt-4">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          />

          {/* Email */}
          <label htmlFor="email" className="block font-semibold mt-4">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          />

          {/* Phone */}
          <label htmlFor="phone" className="block font-semibold mt-4">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          />

          {/* Country */}
          <label htmlFor="country" className="block font-semibold mt-4">
            Country
          </label>
          <input
            type="text"
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          />

          {/* Home Address */}
          <label htmlFor="home" className="block font-semibold mt-4">
            Home Address
          </label>
          <input
            type="text"
            id="home"
            name="home"
            value={formData.home}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          />

          {/* Occupation */}
          <label htmlFor="occupation" className="block font-semibold mt-4">
            Occupation
          </label>
          <input
            type="text"
            id="occupation"
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          />

          {/* Gender */}
          <label htmlFor="gender" className="block font-semibold mt-4">
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          >
            <option value="">Please Select an Option</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={handleReset}
              className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
            >
              Clear Form
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Donation;
