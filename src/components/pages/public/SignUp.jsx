import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

export default function SignUp() {
  //---------------------------------fatch classes-------------------------
  const [classes, setClasses] = useState([]);
  const [academicClassId, setAcademicClassId] = useState("");
  const [loadingClasses, setLoadingClasses] = useState(true);
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/academic-classes",
        );

        setClasses(response.data.data);
      } catch (error) {
        console.error("Failed to load classes:", error);
      } finally {
        setLoadingClasses(false);
      }
    };

    fetchClasses();
  }, []);

  const navigate = useNavigate();

  // -----------------------------------Form Data State-----------------------------
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    institution_name: "",
    academic_class_id: "",
    password: "",
    password_confirmation: "",
    profile_image: null,
  });

  // Loading State
  const [loading, setLoading] = useState(false);

  // Error State
  const [errors, setErrors] = useState({});

  // Success Message
  const [successMessage, setSuccessMessage] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));

    // Clear Previous Field Error
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrors({});
    setSuccessMessage("");

    try {
      // Create FormData
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      // API Request
      const response = await axios.post(
        "http://127.0.0.1:8000/api/register",
        data,
        {
          headers: {
            Accept: "application/json",
          },
        },
      );

      // Success Response
      setSuccessMessage(response.data.message);

      // Reset Form
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        address: "",
        gender: "",
        institution_name: "",
        academic_class_id: "",
        password: "",
        password_confirmation: "",
        profile_image: null,
      });

      e.target.reset();

      // Redirect to Login Page
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      // Validation Errors
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        console.error("Registration Error:", error);

        alert(
          error.response?.data?.message ||
            "Registration failed. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Show Field Error
  const showError = (field) => {
    if (!errors[field]) return null;

    return <p className="text-red-500 text-sm mt-1">{errors[field][0]}</p>;
  };

  return (
    <div className="p-5">
      <h1 className="my-3 font-semibold dark:text-gray-300">সাইন আপ</h1>

      <p className="h-[1px] w-full bg-black opacity-30 dark:bg-gray-100"></p>

      <div className="w-full py-7 flex justify-center">
        <div className="bg-white dark:bg-[#021330] dark:text-gray-300 p-8 w-full max-w-[43rem] rounded-3xl shadow-2xl">
          <h1 className="text-2xl font-galada text-center text-blue-700 dark:text-[#457cdb]">
            সাইন আপ করুন
          </h1>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            {/* Success Message */}
            {successMessage && (
              <p className="text-green-600 text-center my-3">
                {successMessage}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
              <div>
                <label htmlFor="first_name">নামের প্রথম অংশ</label>
                <br />
                <input
                  type="text"
                  id="first_name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="আপনার নাম লিখুন"
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />
                {showError("first_name")}
              </div>

              <div>
                <label htmlFor="last_name">নামের শেষ অংশ</label>
                <br />
                <input
                  type="text"
                  id="last_name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="আপনার পদবি লিখুন"
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />
                {showError("last_name")}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
              <div>
                <label htmlFor="email">ইমেইল ঠিকানা</label>
                <br />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />
                {showError("email")}
              </div>

              <div>
                <label htmlFor="phone">মোবাইল নম্বর</label>
                <br />
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />
                {showError("phone")}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
              <div>
                <label htmlFor="address">ঠিকানা</label>
                <br />
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="আপনার ঠিকানা লিখুন"
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />
                {showError("address")}
              </div>

              <div>
                <p>লিঙ্গ</p>

                <input
                  type="radio"
                  id="male"
                  className="mx-2"
                  name="gender"
                  value="male"
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                />
                <label htmlFor="male" className="mr-4">
                  পুরুষ
                </label>

                <input
                  type="radio"
                  id="female"
                  className="mx-2"
                  name="gender"
                  value="female"
                  checked={formData.gender === "female"}
                  onChange={handleChange}
                />
                <label htmlFor="female" className="mr-4">
                  মহিলা
                </label>

                <input
                  type="radio"
                  id="other"
                  className="mx-2"
                  name="gender"
                  value="other"
                  checked={formData.gender === "other"}
                  onChange={handleChange}
                />
                <label htmlFor="other" className="mr-4">
                  অন্যান্য
                </label>

                {showError("gender")}
              </div>
            </div>

            <div>
              <label htmlFor="institution_name">প্রতিষ্ঠানের নাম</label>
              <br />
              <input
                type="text"
                id="institution_name"
                name="institution_name"
                value={formData.institution_name}
                onChange={handleChange}
                placeholder="আপনার প্রতিষ্ঠানের নাম লিখুন"
                className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
              />
              {showError("institution_name")}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
              <div>
                <label htmlFor="academic_class_id">শ্রেণি</label>
                <br />

                <select
                  name="academic_class_id"
                  id="academic_class_id"
                  value={formData.academic_class_id}
                  onChange={handleChange}
                  disabled={loadingClasses}
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                >
                  <option value="">
                    {loadingClasses
                      ? "ক্লাস লোড হচ্ছে..."
                      : "ক্লাস নির্বাচন করুন"}
                  </option>

                  {classes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>

                {showError("academic_class_id")}
              </div>

              <div>
                <label htmlFor="profile_image">প্রোফাইল ছবি</label>
                <br />

                <input
                  type="file"
                  id="profile_image"
                  name="profile_image"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />

                {showError("profile_image")}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
              <div>
                <label htmlFor="password">পাসওয়ার্ড</label>
                <br />

                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="পাসওয়ার্ড লিখুন"
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />

                {showError("password")}
              </div>

              <div>
                <label htmlFor="password_confirmation">
                  পাসওয়ার্ড নিশ্চিত করুন
                </label>
                <br />

                <input
                  type="password"
                  id="password_confirmation"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  placeholder="পাসওয়ার্ড আবার লিখুন"
                  className="w-full dark:bg-[#0c2e69] border-emerald-300 border rounded-lg outline-none py-2 px-3"
                />

                {showError("password")}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="text-md w-full sm:text-lg transition-all text-white opacity-70 font-semibold rounded-xl gradient-bg py-2 px-5 my-2 disabled:cursor-not-allowed"
            >
              {loading ? "অপেক্ষা করুন..." : "সাইন আপ করুন"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
