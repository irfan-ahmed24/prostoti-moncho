import React from "react";
import {
  BookOpen,
  GraduationCap,
  Clock3,
  Award,
  ArrowRight,
  Play,
  TrendingUp,
  Flame,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const courses = [
  {
    title: "Complete Web Development",
    category: "Web Development",
    instructor: "John Smith",
    progress: 68,
    lessons: "24 / 36 lessons",
    color: "bg-blue-600",
    light: "bg-blue-50 dark:bg-blue-950/60",
    icon: "💻",
  },
  {
    title: "UI/UX Design Masterclass",
    category: "UI/UX Design",
    instructor: "Sarah Wilson",
    progress: 42,
    lessons: "12 / 28 lessons",
    color: "bg-pink-500",
    light: "bg-pink-50 dark:bg-pink-950/50",
    icon: "🎨",
  },
  {
    title: "Python Programming",
    category: "Programming",
    instructor: "Alex Morgan",
    progress: 85,
    lessons: "34 / 40 lessons",
    color: "bg-emerald-500",
    light: "bg-emerald-50 dark:bg-emerald-950/50",
    icon: "🐍",
  },
];

const activities = [
  {
    title: "Completed a lesson",
    subtitle: "React Hooks – useEffect",
    time: "2 hours ago",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
  {
    title: "Started a new course",
    subtitle: "UI/UX Design Masterclass",
    time: "Yesterday",
    icon: Play,
    color: "text-blue-600",
  },
  {
    title: "Certificate earned",
    subtitle: "HTML & CSS Fundamentals",
    time: "2 days ago",
    icon: Award,
    color: "text-amber-500",
  },
];

const weeklyData = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 70 },
  { day: "Wed", value: 50 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 60 },
  { day: "Sat", value: 100 },
  { day: "Sun", value: 35 },
];

function Index() {
  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* Welcome Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              Monday, November 30, 2026
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Welcome back, Irfan 👋
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-gray-300">
              Keep learning, keep growing. You're doing great!
            </p>
          </div>

          <button className="flex w-fit items-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600">
            Explore Courses
            <ArrowRight size={17} />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Enrolled Courses",
              value: "12",
              note: "4 courses in progress",
              icon: BookOpen,
              color: "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300",
            },
            {
              title: "Completed Courses",
              value: "08",
              note: "Keep up the good work!",
              icon: GraduationCap,
              color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
            },
            {
              title: "Learning Hours",
              value: "126h",
              note: "+12 hours this week",
              icon: Clock3,
              color: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
            },
            {
              title: "Certificates",
              value: "06",
              note: "Achievements unlocked",
              icon: Award,
              color: "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-blue-900/70 dark:bg-[#1a3564]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-gray-300">{item.title}</p>
                    <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-500 dark:text-gray-300">{item.note}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Continue Learning */}
          <div className="space-y-5 xl:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Continue Learning
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                  Pick up where you left off
                </p>
              </div>

              <button className="flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200">
                View all <ChevronRight size={16} />
              </button>
            </div>

            {courses.map((course, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md dark:border-blue-900/70 dark:bg-[#1a3564] dark:hover:border-blue-700 sm:p-5"
              >
                <div className="flex gap-4">
                  {/* Course Icon */}
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-3xl ${course.light}`}
                  >
                    {course.icon}
                  </div>

                  {/* Course Details */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-500 dark:text-blue-200/70">
                      {course.category}
                    </p>

                    <h3 className="mt-1 truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                      {course.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500 dark:text-gray-300">
                      Instructor: {course.instructor}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-slate-500 dark:text-gray-300">
                        {course.lessons}
                      </span>
                      <span className="text-xs font-semibold text-slate-700 dark:text-gray-200">
                        {course.progress}%
                      </span>
                    </div>

                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#021330]">
                      <div
                        className={`h-full rounded-full ${course.color} transition-all duration-500`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition group-hover:bg-blue-800 group-hover:text-white dark:bg-[#021330] dark:text-gray-200 dark:group-hover:bg-blue-700">
                    Continue Learning
                    <Play size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Weekly Activity */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">Weekly Activity</h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-gray-300">
                    Your learning consistency
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-2 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                  <TrendingUp size={19} />
                </div>
              </div>

              <div className="mt-6 flex h-40 items-end justify-between gap-2">
                {weeklyData.map((item, index) => (
                  <div
                    key={index}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div
                      className={`w-full max-w-8 rounded-t-lg transition-all duration-500 ${
                        item.day === "Sat"
                          ? "bg-blue-700"
                          : "bg-blue-100 hover:bg-blue-300 dark:bg-blue-950 dark:hover:bg-blue-800"
                      }`}
                      style={{ height: `${item.value}%` }}
                    />

                    <span className="text-[10px] text-slate-400 dark:text-gray-400">
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-blue-50 p-3 dark:bg-[#021330]/70">
                <div className="flex items-center gap-2">
                  <Flame className="text-orange-500" size={18} />
                  <span className="text-sm font-medium text-slate-700 dark:text-gray-200">
                    Learning Streak
                  </span>
                </div>

                <span className="text-sm font-bold text-blue-800 dark:text-blue-300">
                  7 Days 🔥
                </span>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900 dark:text-white">Recent Activity</h2>

                <button className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                  See all
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {activities.map((activity, index) => {
                  const Icon = activity.icon;

                  return (
                    <div key={index} className="flex gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-[#021330]">
                        <Icon size={18} className={activity.color} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 dark:text-gray-100">
                          {activity.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-500 dark:text-gray-300">
                          {activity.subtitle}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400 dark:text-gray-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Daily Goal */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#021330] via-blue-900 to-[#1a3564] p-5 text-white shadow-md">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
              <div className="absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-white/10" />

              <div className="relative">
                <div className="flex items-center gap-2">
                  <CalendarDays size={19} />
                  <p className="text-sm font-semibold">Daily Learning Goal</p>
                </div>

                <h3 className="mt-4 text-2xl font-bold">45 / 60 minutes</h3>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-[75%] rounded-full bg-white" />
                </div>

                <p className="mt-3 text-xs text-blue-100">
                  Only 15 minutes left to reach your daily goal!
                </p>

                <button className="mt-4 flex items-center gap-2 text-sm font-semibold transition hover:gap-3">
                  Start Learning <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Index;
