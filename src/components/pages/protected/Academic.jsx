import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  GraduationCap,
  Search,
  Sparkles,
} from "lucide-react";

const grades = [
  { number: 6, display: "৬", name: "ষষ্ঠ শ্রেণি" },
  { number: 7, display: "৭", name: "সপ্তম শ্রেণি" },
  { number: 8, display: "৮", name: "অষ্টম শ্রেণি" },
  { number: 9, display: "৯", name: "নবম শ্রেণি" },
  { number: 10, display: "১০", name: "দশম শ্রেণি" },
  { number: 11, display: "১১", name: "একাদশ শ্রেণি" },
  { number: 12, display: "১২", name: "দ্বাদশ শ্রেণি" },
];

function UserAcademic() {
  const [query, setQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState(null);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredGrades = grades.filter((grade) =>
    `${grade.number} ${grade.display} ${grade.name}`
      .toLocaleLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#021330] via-blue-900 to-[#1a3564] p-6 text-white shadow-md sm:p-8 lg:p-10">
          <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-blue-400/10" />
          <div className="absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
                <Sparkles size={14} />
                একাডেমিক লার্নিং
              </span>
              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                কোন শ্রেণিতে পড়ছ?
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                তোমার শ্রেণি বেছে নিয়ে পড়াশোনার যাত্রা শুরু করো। ষষ্ঠ থেকে
                দ্বাদশ শ্রেণি পর্যন্ত সবগুলো অপশন একসাথে এখানে রয়েছে।
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-white ring-1 ring-inset ring-white/15">
                <GraduationCap size={18} />
                শ্রেণি ৬–১২
              </div>
            </div>

            <div className="hidden shrink-0 items-center justify-center sm:flex">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/15 bg-white/10">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-blue-800 shadow-xl shadow-black/15">
                  <GraduationCap size={48} strokeWidth={1.7} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                তোমার পড়ার ধাপ
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                শ্রেণি বেছে নাও
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                {selectedGrade
                  ? `নির্বাচিত শ্রেণি: ${selectedGrade.name}`
                  : "তোমার শ্রেণি নির্বাচন করো"}
              </p>
            </div>

            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">শ্রেণি খুঁজুন</span>
              <Search
                aria-hidden="true"
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="শ্রেণি খুঁজুন..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-blue-900/70 dark:bg-[#1a3564] dark:text-white dark:placeholder:text-gray-400 dark:focus:border-blue-400"
              />
            </label>
          </div>

          {filteredGrades.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredGrades.map((grade) => {
                const isSelected = selectedGrade?.number === grade.number;
                return (
                  <button
                    key={grade.number}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedGrade(grade)}
                    className={`group w-full rounded-2xl border p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20 sm:p-6 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50 dark:border-blue-400 dark:bg-[#1e4277]"
                        : "border-slate-200 bg-white hover:border-blue-200 dark:border-blue-900/70 dark:bg-[#1a3564] dark:hover:border-blue-700"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-extrabold transition ${
                          isSelected
                            ? "bg-blue-700 text-white dark:bg-blue-500"
                            : "bg-blue-50 text-blue-800 group-hover:bg-blue-100 dark:bg-[#021330] dark:text-blue-200 dark:group-hover:bg-blue-950"
                        }`}
                      >
                        {grade.display}
                      </div>
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white dark:bg-blue-500">
                          <Check size={14} />
                          নির্বাচিত
                        </span>
                      ) : (
                        <ArrowRight
                          size={19}
                          aria-hidden="true"
                          className="mt-1 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-700 dark:text-blue-200/50 dark:group-hover:text-blue-300"
                        />
                      )}
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                      {grade.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                      এই শ্রেণি নির্বাচন করতে এখানে চাপ দাও
                    </p>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center dark:border-blue-900 dark:bg-[#1a3564]">
              <Search
                size={26}
                aria-hidden="true"
                className="mx-auto text-slate-400 dark:text-blue-200/70"
              />
              <p className="mt-3 font-semibold text-slate-800 dark:text-white">
                কোনো শ্রেণি পাওয়া যায়নি
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                ৬ থেকে ১২ এর মধ্যে কোনো শ্রেণি লিখে খুঁজুন।
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default UserAcademic;
