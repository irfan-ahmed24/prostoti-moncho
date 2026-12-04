import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Save,
  School,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

function readStoredProfile() {
  const savedUser = localStorage.getItem("user");

  if (!savedUser) {
    return { user: {}, error: "" };
  }

  try {
    const user = JSON.parse(savedUser);

    if (!user || typeof user !== "object" || Array.isArray(user)) {
      throw new Error("Stored profile is not an object.");
    }

    return { user, error: "" };
  } catch (error) {
    console.error("Unable to read the saved user profile.", error);
    return {
      user: {},
      error: "প্রোফাইলের তথ্য পড়া যায়নি। আবার লগইন করে চেষ্টা করো।",
    };
  }
}

function ProfileDetail({ icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl bg-slate-50 p-4 dark:bg-[#021330]/70">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm dark:bg-[#1a3564] dark:text-blue-300">
        {React.createElement(icon, { size: 18 })}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-500 dark:text-gray-400">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800 dark:text-gray-100">
          {value || "তথ্য যোগ করা হয়নি"}
        </p>
      </div>
    </div>
  );
}

function getProfileFormData(user) {
  const nameParts = (user.name || "").trim().split(/\s+/).filter(Boolean);

  return {
    first_name: user.first_name || nameParts[0] || "",
    last_name: user.last_name || nameParts.slice(1).join(" "),
    email: user.email || "",
    mobile: user.mobile || user.phone || "",
    address: user.address || "",
    gender: user.gender || "",
    class_name: user.class_name || user.class || "",
    institution_name: user.institution_name || user.institution || "",
  };
}

function Profile() {
  const [storedProfile, setStoredProfile] = useState(readStoredProfile);
  const [imageFailed, setImageFailed] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [editNotice, setEditNotice] = useState("");
  const { user, error } = storedProfile;
  const displayName =
    user.name ||
    [user.first_name, user.last_name].filter(Boolean).join(" ") ||
    "শিক্ষার্থী";
  const profileImage =
    user.profile_image_url || localStorage.getItem("profile_image_url") || "";
  const profileDetails = [
    { label: "ইমেইল", value: user.email, icon: Mail },
    { label: "মোবাইল", value: user.mobile || user.phone, icon: Phone },
    { label: "ঠিকানা", value: user.address, icon: MapPin },
    {
      label: "শ্রেণি",
      value: user.class_name || user.class,
      icon: GraduationCap,
    },
    {
      label: "শিক্ষাপ্রতিষ্ঠান",
      value: user.institution_name || user.institution,
      icon: School,
    },
    { label: "লিঙ্গ", value: user.gender, icon: UserRound },
  ];
  const completedDetails = [
    displayName !== "শিক্ষার্থী",
    user.email,
    user.mobile || user.phone,
    user.address,
    user.class_name || user.class,
    user.institution_name || user.institution,
  ].filter(Boolean).length;
  const profileCompletion = Math.round((completedDetails / 6) * 100);

  const handleEdit = () => {
    setFormData(getProfileFormData(user));
    setEditNotice("");
    setIsEditing(true);
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handlePreviewSave = (event) => {
    event.preventDefault();
    const updatedUser = {
      ...user,
      ...formData,
      name: [formData.first_name, formData.last_name]
        .filter(Boolean)
        .join(" ")
        .trim(),
    };

    setStoredProfile({ user: updatedUser, error });
    setIsEditing(false);
    setEditNotice("প্রিভিউ আপডেট হয়েছে। এই demo-তে তথ্য সার্ভারে সংরক্ষিত হয়নি।");
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <div>
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
            তোমার অ্যাকাউন্ট
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            প্রোফাইল
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-gray-300">
            তোমার ব্যক্তিগত ও পড়াশোনার পরিচিতি এক জায়গায় দেখো।
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200"
          >
            {error}
          </div>
        )}

        {editNotice && (
          <div
            role="status"
            className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800 dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-200"
          >
            {editNotice}
          </div>
        )}

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#021330] via-blue-900 to-[#1a3564] p-6 text-white shadow-md sm:p-8">
          <div className="absolute -right-10 -top-20 h-60 w-60 rounded-full bg-blue-300/10" />
          <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-white/15 text-3xl font-bold text-white ring-4 ring-white/15">
                {profileImage && !imageFailed ? (
                  <img
                    src={profileImage}
                    alt={`${displayName}-এর প্রোফাইল`}
                    className="h-full w-full object-cover"
                    onError={() => setImageFailed(true)}
                  />
                ) : (
                  displayName.charAt(0)
                )}
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
                  <CheckCircle2 size={14} />
                  শিক্ষার্থী অ্যাকাউন্ট
                </span>
                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  {displayName}
                </h2>
                <p className="mt-1 break-all text-sm text-blue-100">
                  {user.email || "ইমেইল যোগ করা হয়নি"}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(user.class_name || user.class) && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50">
                      <GraduationCap size={14} />
                      {user.class_name || user.class}
                    </span>
                  )}
                  {(user.institution_name || user.institution) && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50">
                      <School size={14} />
                      {user.institution_name || user.institution}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm sm:max-w-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-200">
                <ShieldCheck size={23} />
              </div>
              <div>
                <p className="text-sm font-semibold">তোমার প্রোফাইল</p>
                <p className="mt-1 text-xs leading-5 text-blue-100">
                  {profileCompletion === 100
                    ? "সব প্রয়োজনীয় তথ্য যোগ করা হয়েছে।"
                    : `${profileCompletion.toLocaleString("bn-BD")}% তথ্য পূরণ করা আছে`}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  ব্যক্তিগত তথ্য
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                  অ্যাকাউন্টে সংরক্ষিত যোগাযোগ ও পরিচিতির তথ্য
                </p>
              </div>
              {isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-blue-900/70 dark:bg-[#021330] dark:text-gray-200 dark:hover:bg-[#204477]"
                >
                  <X size={16} />
                  বাতিল
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleEdit}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-800 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  <Pencil size={15} />
                  সম্পাদনা
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handlePreviewSave} className="mt-5">
                <div className="mb-4 rounded-xl bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-800 dark:bg-[#021330] dark:text-blue-200">
                  এই edit form-টি frontend preview; এখানে কোনো backend/API যুক্ত নেই।
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    {
                      name: "first_name",
                      label: "নামের প্রথম অংশ",
                      type: "text",
                      required: true,
                    },
                    {
                      name: "last_name",
                      label: "নামের শেষ অংশ",
                      type: "text",
                    },
                    {
                      name: "email",
                      label: "ইমেইল",
                      type: "email",
                      required: true,
                    },
                    { name: "mobile", label: "মোবাইল", type: "tel" },
                    { name: "address", label: "ঠিকানা", type: "text" },
                    {
                      name: "institution_name",
                      label: "শিক্ষাপ্রতিষ্ঠান",
                      type: "text",
                    },
                    { name: "class_name", label: "শ্রেণি", type: "text" },
                  ].map((field) => (
                    <label key={field.name} className="block">
                      <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-gray-200">
                        {field.label}
                      </span>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name] || ""}
                        onChange={handleFieldChange}
                        required={field.required}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-blue-900/70 dark:bg-[#021330] dark:text-white"
                      />
                    </label>
                  ))}

                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-gray-200">
                      লিঙ্গ
                    </span>
                    <select
                      name="gender"
                      value={formData.gender || ""}
                      onChange={handleFieldChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-blue-900/70 dark:bg-[#021330] dark:text-white"
                    >
                      <option value="">নির্বাচন করো</option>
                      <option value="male">পুরুষ</option>
                      <option value="female">মহিলা</option>
                      <option value="other">অন্যান্য</option>
                    </select>
                  </label>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
                  >
                    <Save size={16} />
                    প্রিভিউ আপডেট করো
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profileDetails.map((detail) => (
                  <ProfileDetail
                    key={detail.label}
                    icon={detail.icon}
                    label={detail.label}
                    value={detail.value}
                  />
                ))}
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                  <BookOpen size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    শেখার যাত্রা
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-gray-300">
                    পড়াশোনা চালিয়ে যাও
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-[#021330]/70">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-600 dark:text-gray-300">
                    প্রোফাইল সম্পূর্ণতা
                  </span>
                  <span className="text-sm font-bold text-blue-800 dark:text-blue-300">
                    {profileCompletion.toLocaleString("bn-BD")}%
                  </span>
                </div>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-[#1a3564]"
                  role="progressbar"
                  aria-label="প্রোফাইল সম্পূর্ণতা"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={profileCompletion}
                >
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-gray-400">
                  {profileCompletion === 100
                    ? "দারুণ! তোমার সব প্রয়োজনীয় তথ্য সম্পূর্ণ।"
                    : "আরও তথ্য যোগ করলে তোমার প্রোফাইল পরিচিতি সম্পূর্ণ হবে।"}
                </p>
              </div>

              <Link
                to="/User/Academic"
                className="mt-5 flex items-center justify-between rounded-xl bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
              >
                পড়াশোনা চালিয়ে যাও
                <ArrowRight size={17} />
              </Link>
            </section>

            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-blue-700 p-5 text-white shadow-sm">
              <div className="absolute -bottom-10 -right-8 h-32 w-32 rounded-full bg-white/10" />
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <GraduationCap size={23} />
                </div>
                <h2 className="mt-4 text-lg font-bold">প্রতিদিন একটু এগিয়ে</h2>
                <p className="mt-1 text-sm leading-6 text-blue-100">
                  নিয়মিত পড়াশোনা আর অনুশীলন তোমাকে লক্ষ্যের আরও কাছে নিয়ে
                  যাবে।
                </p>
                <Link
                  to="/User/Practice"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:gap-3"
                >
                  প্র্যাকটিস শুরু করো
                  <ArrowRight size={16} />
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Profile;
