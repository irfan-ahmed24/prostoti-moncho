import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  GraduationCap,
  Languages,
  Sparkles,
} from "lucide-react";
import classContent from "../../../Data/ClassContent.json";
import Classes from "./Classes/Classes";

const classes = classContent.classes;

const subjectIcons = {
  book: BookOpen,
  language: Languages,
  math: Calculator,
};

const subjectIconStyles = [
  "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300",
  "bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300",
  "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300",
];

function Academic() {
  const { classId, subjectId, chapterId } = useParams();

  const currentClass = classes.find((item) => item.id === classId);
  const currentSubject = currentClass?.subjects.find(
    (item) => item.id === subjectId,
  );
  const currentChapter = currentSubject?.chapters.find(
    (item) => item.id === chapterId,
  );
  if (
    (classId && !currentClass) ||
    (subjectId && !currentSubject) ||
    (chapterId && !currentChapter)
  ) {
    return (
      <div className="min-h-screen p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            এই পড়ার বিষয়টি পাওয়া যায়নি
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-gray-300">
            ঠিকানা বা বিষয়টি পরীক্ষা করে আবার চেষ্টা করুন।
          </p>
          <Link
            to="/User/Academic"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            <ArrowLeft size={16} />
            সব শ্রেণি দেখুন
          </Link>
        </div>
      </div>
    );
  }

  if (!classId) {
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

          <Classes classes={classes} />
        </div>
      </div>
    );
  }

  const pageTitle =
    currentChapter?.title ||
    currentSubject?.name ||
    currentClass.displayName;
  const pageDescription = currentChapter
    ? `${currentSubject.name} · ${currentClass.displayName} · ডেমো পাঠ`
    : currentSubject
      ? `${currentSubject.chapters.length.toLocaleString("bn-BD")}টি অধ্যায়`
      : "তোমার পছন্দের বিষয় বেছে নাও";

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            to="/User/Academic"
            className="font-medium text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
          >
            পড়াশোনা
          </Link>
          <ChevronRight
            size={15}
            aria-hidden="true"
            className="text-slate-400"
          />
          {currentSubject ? (
            <Link
              to={`/User/Academic/${currentClass.id}`}
              className="font-medium text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
            >
              {currentClass.displayName}
            </Link>
          ) : (
            <span className="font-medium text-slate-600 dark:text-gray-300">
              {currentClass.displayName}
            </span>
          )}
          {currentSubject && (
            <>
              <ChevronRight
                size={15}
                aria-hidden="true"
                className="text-slate-400"
              />
              {currentChapter ? (
                <Link
                  to={`/User/Academic/${currentClass.id}/${currentSubject.id}`}
                  className="font-medium text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
                >
                  {currentSubject.name}
                </Link>
              ) : (
                <span className="font-medium text-slate-600 dark:text-gray-300">
                  {currentSubject.name}
                </span>
              )}
            </>
          )}
          {currentChapter && (
            <>
              <ChevronRight
                size={15}
                aria-hidden="true"
                className="text-slate-400"
              />
              <span className="text-slate-500 dark:text-gray-400">
                {currentChapter.title}
              </span>
            </>
          )}
        </nav>

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#021330] via-blue-900 to-[#1a3564] p-6 text-white shadow-md sm:p-8">
          <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-blue-400/10" />
          <div className="relative flex items-center gap-4">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-blue-100 sm:flex">
              {currentChapter ? (
                <BookOpen size={27} />
              ) : (
                <GraduationCap size={29} />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-blue-200">
                {currentChapter
                  ? "অধ্যায়"
                  : currentSubject
                    ? currentClass.displayName
                    : "বিষয়সমূহ"}
              </p>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                {pageTitle}
              </h1>
              <p className="mt-1 text-sm text-blue-100">{pageDescription}</p>
            </div>
          </div>
        </section>

        {!currentSubject && (
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                বিষয় বেছে নাও
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                {currentClass.displayName} এর জন্য বিষয়সমূহ
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {currentClass.subjects.map((subject, index) => {
                const Icon = subjectIcons[subject.icon] || BookOpen;
                return (
                  <Link
                    key={subject.id}
                    to={`/User/Academic/${currentClass.id}/${subject.id}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-blue-900/70 dark:bg-[#1a3564] dark:hover:border-blue-700 sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          subjectIconStyles[index % subjectIconStyles.length]
                        }`}
                      >
                        <Icon size={23} strokeWidth={1.8} />
                      </div>
                      <ArrowRight
                        size={19}
                        aria-hidden="true"
                        className="mt-1 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-700 dark:text-blue-200/50 dark:group-hover:text-blue-300"
                      />
                    </div>
                    <h2 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                      {subject.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                      {subject.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-blue-800 dark:border-blue-900/70 dark:text-blue-200">
                      <span>
                        {subject.chapters.length.toLocaleString("bn-BD")}টি
                        অধ্যায়
                      </span>
                      <span>পড়া শুরু করুন</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {currentSubject && !currentChapter && (
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                অধ্যায়সমূহ
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                পড়ার জন্য একটি অধ্যায় বেছে নাও
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {currentSubject.chapters.map((chapter, index) => (
                <Link
                  key={chapter.id}
                  to={`/User/Academic/${currentClass.id}/${currentSubject.id}/${chapter.id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-blue-900/70 dark:bg-[#1a3564] dark:hover:border-blue-700 sm:p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-800 dark:bg-[#021330] dark:text-blue-200">
                    {(index + 1).toLocaleString("bn-BD")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-bold text-slate-900 dark:text-white">
                      {chapter.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 dark:text-gray-300">
                      {chapter.demoContent.length.toLocaleString("bn-BD")}টি
                      ডেমো অংশ
                    </p>
                  </div>
                  <ChevronRight
                    size={19}
                    aria-hidden="true"
                    className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-700 dark:text-blue-200/50 dark:group-hover:text-blue-300"
                  />
                </Link>
              ))}
            </div>
          </section>
        )}

        {currentChapter && (
          <section>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  অধ্যায়ের পাঠ
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                  নিচের কনটেন্টগুলো নমুনা হিসেবে দেওয়া হয়েছে
                </p>
              </div>
              <Link
                to={`/User/Academic/${currentClass.id}/${currentSubject.id}`}
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-800 transition hover:border-blue-200 hover:bg-blue-50 dark:border-blue-900/70 dark:bg-[#1a3564] dark:text-blue-200 dark:hover:bg-[#204477]"
              >
                <ArrowLeft size={16} />
                অধ্যায়সমূহ
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {currentChapter.demoContent.map((item, index) => (
                <article
                  key={`${item.title}-${index}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-6"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-800 dark:bg-[#021330] dark:text-blue-200">
                      {(index + 1).toLocaleString("bn-BD")}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">
                      ডেমো কনটেন্ট
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-gray-300">
                    {item.content}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default Academic;
