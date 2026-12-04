import React, { useState } from "react";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Flame,
  Languages,
  Search,
  Sparkles,
  Target,
  X,
  XCircle,
} from "lucide-react";
import practiceData from "../../../Data/Practice.json";

const subjectIcons = {
  math: Target,
  science: Atom,
  english: Languages,
  bangla: BookOpen,
};

const subjectStyles = {
  math: {
    icon: "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300",
    badge: "bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-200",
    bar: "bg-blue-600",
  },
  science: {
    icon: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    badge: "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200",
    bar: "bg-emerald-500",
  },
  english: {
    icon: "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300",
    badge: "bg-violet-50 text-violet-800 dark:bg-violet-950/60 dark:text-violet-200",
    bar: "bg-violet-500",
  },
  bangla: {
    icon: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    badge: "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200",
    bar: "bg-amber-500",
  },
};

function UserPractice() {
  const [activeSubject, setActiveSubject] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSet, setActiveSet] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const filteredSets = practiceData.sets.filter((practiceSet) => {
    const matchesSubject =
      activeSubject === "all" || practiceSet.subjectId === activeSubject;
    const searchText =
      `${practiceSet.title} ${practiceSet.subject} ${practiceSet.chapter}`.toLocaleLowerCase();
    return matchesSubject && searchText.includes(searchQuery.trim().toLocaleLowerCase());
  });

  const totalQuestions = practiceData.sets.reduce(
    (total, practiceSet) => total + practiceSet.questions.length,
    0,
  );
  const currentQuestion = activeSet?.questions[questionIndex];

  const startPractice = (practiceSet) => {
    setActiveSet(practiceSet);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsComplete(false);
  };

  const closePractice = () => {
    setActiveSet(null);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsComplete(false);
  };

  const goToNextQuestion = () => {
    const nextScore =
      score + (selectedAnswer === currentQuestion.answerIndex ? 1 : 0);
    setScore(nextScore);

    if (questionIndex === activeSet.questions.length - 1) {
      setIsComplete(true);
      return;
    }

    setQuestionIndex((index) => index + 1);
    setSelectedAnswer(null);
  };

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
                শেখো · অনুশীলন করো · এগিয়ে যাও
              </span>
              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                দ্রুত প্র্যাকটিস
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                ছোট ছোট অনুশীলনে ঝালিয়ে নাও তোমার শেখা। পছন্দের বিষয় বেছে
                নাও, উত্তর দাও আর সঙ্গে সঙ্গেই জেনে নাও কেমন হলো।
              </p>
              <a
                href="#practice-topics"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-900 transition hover:bg-blue-50"
              >
                অনুশীলন বেছে নাও
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="grid w-full max-w-sm grid-cols-2 gap-3 sm:w-auto">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-blue-200">
                  <BookOpen size={17} />
                  <span className="text-xs">প্র্যাকটিস সেট</span>
                </div>
                <p className="mt-3 text-2xl font-bold">
                  {practiceData.sets.length.toLocaleString("bn-BD")}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-blue-200">
                  <Target size={17} />
                  <span className="text-xs">ডেমো প্রশ্ন</span>
                </div>
                <p className="mt-3 text-2xl font-bold">
                  {totalQuestions.toLocaleString("bn-BD")}+
                </p>
              </div>
              <div className="col-span-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400/15 text-orange-300">
                    <Flame size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">আজকের লক্ষ্য</p>
                    <p className="mt-0.5 text-xs text-blue-200">
                      প্রতিদিন একটু করে অনুশীলন
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-blue-100">১০ মিনিট</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="practice-topics"
          className="scroll-mt-6 space-y-5"
          aria-labelledby="topics-heading"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                তোমার শেখার জায়গা
              </p>
              <h2
                id="topics-heading"
                className="mt-1 text-2xl font-bold text-slate-900 dark:text-white"
              >
                বিষয় বেছে অনুশীলন করো
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                প্রতিটি সেটে আছে ছোট্ট কুইজ আর তাৎক্ষণিক ব্যাখ্যা
              </p>
            </div>

            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">প্র্যাকটিস খুঁজুন</span>
              <Search
                size={17}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="বিষয় বা অধ্যায় খুঁজুন"
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-blue-900/70 dark:bg-[#1a3564] dark:text-white dark:placeholder:text-gray-400"
              />
            </label>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveSubject("all")}
              aria-pressed={activeSubject === "all"}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeSubject === "all"
                  ? "bg-blue-800 text-white dark:bg-blue-700"
                  : "bg-white text-slate-600 hover:bg-blue-50 dark:bg-[#1a3564] dark:text-gray-300 dark:hover:bg-[#204477]"
              }`}
            >
              সব বিষয়
            </button>
            {practiceData.subjects.map((subject) => (
              <button
                key={subject.id}
                type="button"
                onClick={() => setActiveSubject(subject.id)}
                aria-pressed={activeSubject === subject.id}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeSubject === subject.id
                    ? "bg-blue-800 text-white dark:bg-blue-700"
                    : "bg-white text-slate-600 hover:bg-blue-50 dark:bg-[#1a3564] dark:text-gray-300 dark:hover:bg-[#204477]"
                }`}
              >
                {subject.name}
              </button>
            ))}
          </div>

          {filteredSets.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredSets.map((practiceSet) => {
                const Icon = subjectIcons[practiceSet.subjectId] || BookOpen;
                const styles =
                  subjectStyles[practiceSet.subjectId] || subjectStyles.math;

                return (
                  <article
                    key={practiceSet.id}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-blue-900/70 dark:bg-[#1a3564] dark:hover:border-blue-700 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles.icon}`}
                      >
                        <Icon size={23} strokeWidth={1.8} />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.badge}`}
                      >
                        {practiceSet.difficulty}
                      </span>
                    </div>

                    <p className="mt-5 text-xs font-semibold text-blue-700 dark:text-blue-300">
                      {practiceSet.subject}{" "}
                      <span className="px-1 text-slate-300 dark:text-blue-200/50">
                        ·
                      </span>{" "}
                      {practiceSet.chapter}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                      {practiceSet.title}
                    </h3>
                    <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500 dark:text-gray-300">
                      {practiceSet.description}
                    </p>

                    <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-blue-900/70 dark:text-gray-300">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen size={14} />
                        {practiceSet.questions.length.toLocaleString("bn-BD")}টি
                        প্রশ্ন
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={14} />
                        {practiceSet.durationMinutes.toLocaleString("bn-BD")} মিনিট
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => startPractice(practiceSet)}
                      className="mt-5 flex w-full items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-blue-800 transition group-hover:bg-blue-800 group-hover:text-white dark:bg-[#021330] dark:text-blue-200 dark:group-hover:bg-blue-700 dark:group-hover:text-white"
                    >
                      প্র্যাকটিস শুরু করো
                      <ChevronRight size={17} />
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center dark:border-blue-900 dark:bg-[#1a3564]">
              <Search
                size={28}
                className="mx-auto text-slate-400 dark:text-gray-500"
              />
              <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">
                কোনো প্র্যাকটিস সেট পাওয়া যায়নি
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                অন্য বিষয় বেছে নাও অথবা খোঁজার শব্দটি বদলে দেখো।
              </p>
            </div>
          )}
        </section>
      </div>

      {activeSet && currentQuestion && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={closePractice}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-dialog-title"
            className="my-auto w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                  {activeSet.subject} · {activeSet.chapter}
                </p>
                <h2
                  id="practice-dialog-title"
                  className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
                >
                  {activeSet.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closePractice}
                aria-label="প্র্যাকটিস বন্ধ করুন"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-gray-300 dark:hover:bg-[#021330] dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {!isComplete ? (
              <>
                <div className="mt-6 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-gray-300">
                  <span>
                    প্রশ্ন {(questionIndex + 1).toLocaleString("bn-BD")} /{" "}
                    {activeSet.questions.length.toLocaleString("bn-BD")}
                  </span>
                  <span>
                    স্কোর: {score.toLocaleString("bn-BD")}
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-[#021330]">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{
                      width: `${((questionIndex + 1) / activeSet.questions.length) * 100}%`,
                    }}
                  />
                </div>

                <p className="mt-7 text-lg font-semibold leading-8 text-slate-900 dark:text-white">
                  {currentQuestion.prompt}
                </p>

                <div className="mt-5 space-y-3">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = currentQuestion.answerIndex === index;
                    let optionStyle =
                      "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50 dark:border-blue-900/70 dark:bg-[#1a3564] dark:text-gray-200 dark:hover:bg-[#204477]";

                    if (selectedAnswer !== null && isCorrect) {
                      optionStyle =
                        "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100";
                    } else if (isSelected && !isCorrect) {
                      optionStyle =
                        "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100";
                    }

                    return (
                      <button
                        key={`${currentQuestion.id}-${index}`}
                        type="button"
                        disabled={selectedAnswer !== null}
                        onClick={() => setSelectedAnswer(index)}
                        className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition disabled:cursor-default ${optionStyle}`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600 dark:bg-[#021330] dark:text-gray-300">
                          {(index + 1).toLocaleString("bn-BD")}
                        </span>
                        <span className="flex-1">{option}</span>
                        {selectedAnswer !== null && isCorrect && (
                          <Check size={17} className="text-emerald-600 dark:text-emerald-300" />
                        )}
                        {isSelected && !isCorrect && (
                          <X size={17} className="text-rose-600 dark:text-rose-300" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null && (
                  <div
                    role="status"
                    className={`mt-4 flex gap-3 rounded-xl p-4 ${
                      selectedAnswer === currentQuestion.answerIndex
                        ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100"
                        : "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
                    }`}
                  >
                    {selectedAnswer === currentQuestion.answerIndex ? (
                      <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                    ) : (
                      <XCircle size={19} className="mt-0.5 shrink-0" />
                    )}
                    <div>
                      <p className="text-sm font-bold">
                        {selectedAnswer === currentQuestion.answerIndex
                          ? "দারুণ! সঠিক উত্তর"
                          : "এবার সঠিক উত্তরটি দেখে নাও"}
                      </p>
                      <p className="mt-1 text-sm leading-6 opacity-90">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={goToNextQuestion}
                    disabled={selectedAnswer === null}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-blue-700 dark:hover:bg-blue-600"
                  >
                    {questionIndex === activeSet.questions.length - 1
                      ? "ফলাফল দেখো"
                      : "পরের প্রশ্ন"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <CheckCircle2 size={34} />
                </div>
                <p className="mt-5 text-sm font-semibold text-blue-700 dark:text-blue-300">
                  অনুশীলন সম্পন্ন
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                  {score} / {activeSet.questions.length}টি সঠিক
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-gray-300">
                  {score === activeSet.questions.length
                    ? "চমৎকার! সবগুলো প্রশ্নের সঠিক উত্তর দিয়েছ।"
                    : "ভালো চেষ্টা! ব্যাখ্যাগুলো দেখে আরেকবার অনুশীলন করতে পারো।"}
                </p>
                <button
                  type="button"
                  onClick={() => startPractice(activeSet)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  আবার অনুশীলন করো
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default UserPractice;
