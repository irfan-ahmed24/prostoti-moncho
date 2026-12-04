import React, { useState } from "react";
import {
  ArrowUpRight,
  Crown,
  Flame,
  Medal,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import leaderboardData from "../../../Data/Leaderboard.json";

const periods = [
  { id: "weekly", label: "এই সপ্তাহ" },
  { id: "monthly", label: "এই মাস" },
  { id: "overall", label: "সর্বমোট" },
];

const podiumStyles = {
  1: {
    card: "border-amber-200 bg-gradient-to-b from-amber-50 to-white dark:border-amber-700/50 dark:from-amber-950/50 dark:to-[#1a3564]",
    medal: "bg-amber-400 text-amber-950",
    glow: "shadow-amber-900/10",
    icon: Crown,
  },
  2: {
    card: "border-slate-200 bg-gradient-to-b from-slate-50 to-white dark:border-blue-900/70 dark:from-[#204477] dark:to-[#1a3564]",
    medal: "bg-slate-300 text-slate-800",
    glow: "shadow-slate-900/5",
    icon: Medal,
  },
  3: {
    card: "border-orange-200 bg-gradient-to-b from-orange-50 to-white dark:border-orange-900/50 dark:from-orange-950/30 dark:to-[#1a3564]",
    medal: "bg-orange-300 text-orange-950",
    glow: "shadow-orange-900/5",
    icon: Medal,
  },
};

function LeaderBoard() {
  const [activePeriod, setActivePeriod] = useState("weekly");

  const rankedStudents = [...leaderboardData.students]
    .sort((first, second) => second.scores[activePeriod] - first.scores[activePeriod])
    .map((student, index) => ({ ...student, rank: index + 1 }));

  const podiumStudents = [rankedStudents[1], rankedStudents[0], rankedStudents[2]].filter(
    Boolean,
  );
  const averageScore = Math.round(
    rankedStudents.reduce(
      (total, student) => total + student.scores[activePeriod],
      0,
    ) / rankedStudents.length,
  );

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#021330] via-blue-900 to-[#1a3564] p-6 text-white shadow-md sm:p-8 lg:p-10">
          <div className="absolute -right-14 -top-20 h-64 w-64 rounded-full bg-amber-300/10" />
          <div className="absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
                <Sparkles size={14} />
                শেখার পথে সেরাদের তালিকা
              </span>
              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                লিডারবোর্ড
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                নিয়মিত পড়াশোনা আর অনুশীলনে এগিয়ে থাকো। তোমার বন্ধুদের
                অগ্রগতি দেখো, অনুপ্রেরণা নাও, আর নিজের সেরাটা দাও।
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-blue-100 ring-1 ring-inset ring-white/10">
                <Trophy size={15} className="text-amber-300" />
                নমুনা শিক্ষার্থী ও ডেমো স্কোর
              </div>
            </div>

            <div className="flex items-center gap-4 self-start rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm sm:self-auto sm:p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-300/15 text-amber-200">
                <Trophy size={25} />
              </div>
              <div>
                <p className="text-xs text-blue-200">এই সময়ের শীর্ষ স্কোর</p>
                <p className="mt-1 text-2xl font-bold">
                  {rankedStudents[0]?.scores[activePeriod].toLocaleString("bn-BD")}{" "}
                  <span className="text-sm font-medium text-blue-200">XP</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-gray-300">
                অংশগ্রহণকারী
              </p>
              <span className="rounded-xl bg-blue-50 p-2.5 text-blue-700 dark:bg-[#021330] dark:text-blue-300">
                <Users size={19} />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              {rankedStudents.length.toLocaleString("bn-BD")}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
              এই তালিকার শিক্ষার্থী
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-gray-300">
                গড় স্কোর
              </p>
              <span className="rounded-xl bg-violet-50 p-2.5 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                <ArrowUpRight size={19} />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              {averageScore.toLocaleString("bn-BD")}
              <span className="ml-1 text-sm font-semibold text-slate-400">
                XP
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
              নির্বাচিত সময়ের গড়
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-gray-300">
                শীর্ষ শিক্ষার্থীর স্ট্রিক
              </p>
              <span className="rounded-xl bg-orange-50 p-2.5 text-orange-600 dark:bg-orange-950/40 dark:text-orange-300">
                <Flame size={19} />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              {rankedStudents[0]?.streak.toLocaleString("bn-BD")}
              <span className="ml-1 text-sm font-semibold text-slate-400">
                দিন
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
              প্রতিদিন শেখার ধারাবাহিকতা
            </p>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                সেরা শিক্ষার্থীরা
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                সময় বেছে নিয়ে স্কোর অনুযায়ী র‍্যাঙ্কিং দেখো
              </p>
            </div>

            <div
              className="flex w-fit gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]"
              role="group"
              aria-label="লিডারবোর্ডের সময়সীমা"
            >
              {periods.map((period) => (
                <button
                  key={period.id}
                  type="button"
                  onClick={() => setActivePeriod(period.id)}
                  aria-pressed={activePeriod === period.id}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                    activePeriod === period.id
                      ? "bg-blue-800 text-white shadow-sm dark:bg-blue-700"
                      : "text-slate-600 hover:bg-slate-100 dark:text-gray-300 dark:hover:bg-[#021330]"
                  }`}
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-3">
            {podiumStudents.map((student) => {
              const style = podiumStyles[student.rank];
              const MedalIcon = style.icon;

              return (
                <article
                  key={student.id}
                  className={`relative rounded-2xl border p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md ${style.card} ${style.glow} ${
                    student.rank === 1 ? "md:order-2 md:pb-7 md:pt-7" : ""
                  } ${student.rank === 2 ? "md:order-1" : ""} ${
                    student.rank === 3 ? "md:order-3" : ""
                  }`}
                >
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${style.medal}`}
                  >
                    <MedalIcon size={25} />
                  </div>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-gray-300">
                    {student.rank === 1
                      ? "চ্যাম্পিয়ন"
                      : `${student.rank.toLocaleString("bn-BD")}য় স্থান`}
                  </p>
                  <div className="mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-indigo-500 text-xl font-bold text-white shadow-md ring-4 ring-white dark:ring-[#1a3564]">
                    {student.name.charAt(0)}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {student.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-gray-300">
                    {student.className}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-slate-800 dark:bg-[#021330]/70 dark:text-white">
                    <Trophy size={15} className="text-amber-500" />
                    {student.scores[activePeriod].toLocaleString("bn-BD")} XP
                  </div>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-gray-300">
                    <Flame size={14} className="text-orange-500" />
                    {student.streak.toLocaleString("bn-BD")} দিনের স্ট্রিক
                  </p>
                </article>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-blue-900/70 sm:px-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  র‍্যাঙ্কিং তালিকা
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-gray-300">
                  {periods.find((period) => period.id === activePeriod)?.label}র
                  স্কোর
                </p>
              </div>
              <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800 dark:bg-[#021330] dark:text-blue-200">
                {rankedStudents.length.toLocaleString("bn-BD")} জন
              </span>
            </div>

            <div className="grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 bg-slate-50/80 px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:bg-[#021330]/60 dark:text-gray-400 sm:grid-cols-[72px_minmax(0,1fr)_120px_120px] sm:px-6">
              <span>র‍্যাঙ্ক</span>
              <span>শিক্ষার্থী</span>
              <span className="hidden sm:block">স্ট্রিক</span>
              <span className="text-right">স্কোর</span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-blue-900/60">
              {rankedStudents.slice(3).map((student) => (
                <div
                  key={student.id}
                  className="grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 transition hover:bg-blue-50/40 dark:hover:bg-[#021330]/30 sm:grid-cols-[72px_minmax(0,1fr)_120px_120px] sm:px-6"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-600 dark:bg-[#021330] dark:text-gray-300">
                    {student.rank.toLocaleString("bn-BD")}
                  </span>
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-800 dark:bg-[#021330] dark:text-blue-200">
                      {student.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800 dark:text-gray-100">
                        {student.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-gray-400">
                        {student.className}
                      </p>
                    </div>
                  </div>
                  <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-gray-300 sm:flex">
                    <Flame size={14} className="text-orange-500" />
                    {student.streak.toLocaleString("bn-BD")} দিন
                  </span>
                  <span className="text-right text-sm font-bold text-slate-800 dark:text-white">
                    {student.scores[activePeriod].toLocaleString("bn-BD")}
                    <span className="ml-1 text-[10px] font-medium text-slate-400">
                      XP
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LeaderBoard;
