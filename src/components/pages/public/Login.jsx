import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Login Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login",
        {
          username: formData.username.trim(),
          password: formData.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        },
      );

      // Check Login Success
      if (response.status === 200) {
        console.log("Login Successful:", response.data);
        // Get User Information
        const data = response.data.data;
        const user = data.user;

        // Get Token
        const token = data.token;

        // Get Profile Image
        const profileImage = data.profile_image_url || "";

        // Check Backend Response
        if (!user || !token) {
          throw new Error("Invalid login response!");
        }

        // Save Token
        localStorage.setItem("token", token);

        // Save User Information
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...user,
            profile_image_url: profileImage,
          }),
        );

        // Save Profile Image
        localStorage.setItem("profile_image_url", profileImage);

        // Full Website Reload + Redirect
        window.location.href = "/User/Index";
      }
    } catch (err) {
      console.error("Login Error:", err);

      if (err.response) {
        if (err.response.status === 401) {
          setError("ইউজারনেম/ইমেইল অথবা পাসওয়ার্ড ভুল!");
        } else if (err.response.status === 422) {
          setError("সঠিক তথ্য প্রদান করুন!");
        } else {
          setError(err.response.data?.message || "Login failed!");
        }
      } else {
        setError(
          err.message === "Invalid login response!"
            ? "সার্ভার থেকে সঠিক তথ্য পাওয়া যায়নি!"
            : "সার্ভারের সাথে সংযোগ করা যাচ্ছে না!",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5">
      <h1 className="my-3 font-semibold dark:text-gray-300">সাইন ইন</h1>

      <p className="h-[1px] w-full bg-black dark:bg-gray-100 opacity-30"></p>

      <div className="flex justify-center items-center">
        <div className="bg-white dark:bg-[#021330] w-full dark:text-gray-300 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all mt-14 p-8 sm:max-w-[30rem]">
          <h1 className="text-3xl font-bold text-center mb-6 dark:text-gray-300">
            লগইন করুন
          </h1>

          <form onSubmit={handleSubmit}>
            {/* Username or Email */}
            <div className="mb-4">
              <label htmlFor="username">ইউজারনেম অথবা ইমেইল</label>

              <br />

              <input
                type="text"
                name="username"
                id="username"
                value={formData.username}
                onChange={handleChange}
                required
                autoComplete="username"
                placeholder="Username অথবা Email"
                className="w-full border dark:bg-[#052255] border-gray-500 py-2 px-3 rounded-lg focus:outline-blue-700"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label htmlFor="password">পাসওয়ার্ড</label>

              <br />

              <input
                type="password"
                name="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                placeholder="পাসওয়ার্ড লিখুন"
                className="w-full border dark:bg-[#052255] border-gray-500 py-2 px-3 rounded-lg focus:outline-blue-700"
              />
            </div>

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="text-md cursor-pointer relative w-full sm:text-lg transition-all text-white font-semibold rounded-xl gradient-bg py-2 px-5 my-2 disabled:opacity-50"
            >
              {loading ? "লগইন হচ্ছে..." : "লগইন"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
