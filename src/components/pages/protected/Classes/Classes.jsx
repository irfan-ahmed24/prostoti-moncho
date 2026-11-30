import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";

function Classes({ classes }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredClasses = classes.filter((item) =>
    `${item.number} ${item.displayName}`
      .toLocaleLowerCase()
      .includes(normalizedQuery),
  );

  return (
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
            শ্রেণি নির্বাচন করলে সেই শ্রেণির বিষয়গুলো দেখানো হবে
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

      {filteredClasses.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredClasses.map((grade) => (
            <Link
              key={grade.id}
              to={`/User/Academic/${grade.id}`}
              className="group w-full rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20 dark:border-blue-900/70 dark:bg-[#1a3564] dark:hover:border-blue-700 sm:p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-extrabold text-blue-800 transition group-hover:bg-blue-100 dark:bg-[#021330] dark:text-blue-200 dark:group-hover:bg-blue-950">
                  {grade.number.toLocaleString("bn-BD")}
                </div>
                <ArrowRight
                  size={19}
                  aria-hidden="true"
                  className="mt-1 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-700 dark:text-blue-200/50 dark:group-hover:text-blue-300"
                />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                {grade.displayName}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                এই শ্রেণির বিষয়গুলো দেখতে এখানে চাপ দাও
              </p>
            </Link>
          ))}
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
  );
}

export default Classes;