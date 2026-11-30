import React, { useCallback, useEffect, useState } from "react";
import {
  Award,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Medal,
  Search,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import examData from "../../../Data/Exam.json";

const tabs = [
  { id: "mock", label: "মক টেস্ট" },
  { id: "bank", label: "প্রশ্ন ব্যাংক" },
  { id: "results", label: "রিপোর্ট" },
];

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function SubjectChapterSelector({
  subjects,
  subjectId,
  chapterId,
  onSubjectChange,
  onChapterChange,
}) {
  const subject = subjects.find((item) => item.id === subjectId);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200">
          বিষয়
        </span>
        <select
          value={subjectId}
          onChange={onSubjectChange}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-blue-900/70 dark:bg-[#021330] dark:text-white"
        >
          {subjects.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200">
          অধ্যায়
        </span>
        <select
          value={chapterId}
          onChange={onChapterChange}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-blue-900/70 dark:bg-[#021330] dark:text-white"
        >
          {subject?.chapters.map((chapter) => (
            <option key={chapter.id} value={chapter.id}>
              {chapter.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

function UserExam() {
  const [activeTab, setActiveTab] = useState("mock");
  const [selectedSubjectId, setSelectedSubjectId] = useState(
    examData.subjects[0].id,
  );
  const [selectedChapterId, setSelectedChapterId] = useState(
    examData.subjects[0].chapters[0].id,
  );
  const [questionSearch, setQuestionSearch] = useState("");
  const [revealedQuestions, setRevealedQuestions] = useState({});
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsRemaining, setSecondsRemaining] = useState(0);
  const [quizResult, setQuizResult] = useState(null);

  const selectedSubject = examData.subjects.find(
    (subject) => subject.id === selectedSubjectId,
  );
  const selectedChapter = selectedSubject.chapters.find(
    (chapter) => chapter.id === selectedChapterId,
  );
  const totalQuestionCount = examData.subjects.reduce(
    (total, subject) =>
      total +
      subject.chapters.reduce(
        (subjectTotal, chapter) => subjectTotal + chapter.questions.length,
        0,
      ),
    0,
  );
  const activeQuestion = quizQuestions[questionIndex];

  const finishQuiz = useCallback(() => {
    if (quizQuestions.length === 0) {
      return;
    }

    const correctCount = quizQuestions.reduce(
      (total, question) =>
        total + (answers[question.id] === question.answerIndex ? 1 : 0),
      0,
    );

    setQuizResult({
      questions: quizQuestions,
      answers: { ...answers },
      correctCount,
      subjectName: selectedSubject.name,
      chapterName: selectedChapter.name,
    });
    setActiveTab("result");
  }, [answers, quizQuestions, selectedChapter.name, selectedSubject.name]);

  useEffect(() => {
    if (activeTab !== "quiz") {
      return undefined;
    }

    if (secondsRemaining <= 0) {
      finishQuiz();
      return undefined;
    }

    const timer = window.setTimeout(
      () => setSecondsRemaining((remaining) => remaining - 1),
      1000,
    );

    return () => window.clearTimeout(timer);
  }, [activeTab, finishQuiz, secondsRemaining]);

  const handleSubjectChange = (event) => {
    const nextSubject = examData.subjects.find(
      (subject) => subject.id === event.target.value,
    );

    if (!nextSubject) {
      return;
    }

    setSelectedSubjectId(nextSubject.id);
    setSelectedChapterId(nextSubject.chapters[0].id);
  };

  const handleStartQuiz = () => {
    setQuizQuestions(selectedChapter.questions);
    setQuestionIndex(0);
    setAnswers({});
    setSecondsRemaining(selectedChapter.durationMinutes * 60);
    setQuizResult(null);
    setActiveTab("quiz");
  };

  const handleAnswer = (answerIndex) => {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [activeQuestion.id]: answerIndex,
    }));
  };

  const visibleQuestions = selectedChapter.questions.filter((question) =>
    question.prompt
      .toLocaleLowerCase()
      .includes(questionSearch.trim().toLocaleLowerCase()),
  );

  const StatCard = ({ icon, label, value, note }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-gray-300">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-blue-700 dark:bg-[#021330] dark:text-blue-300">
          {icon}
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-gray-400">{note}</p>
    </div>
  );

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#021330] via-blue-900 to-[#1a3564] p-6 text-white shadow-md sm:p-8 lg:p-10">
          <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-blue-400/10" />
          <div className="absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
                <Sparkles size={14} />
                এক্সাম প্রিপারেশন
              </span>
              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                পরীক্ষা দিয়ে যাচাই করো প্রস্তুতি
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                অধ্যায়ভিত্তিক মক টেস্ট দাও, প্রশ্ন ব্যাংক থেকে অনুশীলন করো,
                আর প্রতিটি পরীক্ষার ফলাফল দেখে নিজের অগ্রগতি বুঝে নাও।
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-white ring-1 ring-inset ring-white/15">
                <Target size={17} />
                {examData.className} · নমুনা ডেটা
              </div>
            </div>

            <div className="hidden shrink-0 items-center justify-center sm:flex">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/15 bg-white/10">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-blue-800 shadow-xl shadow-black/15">
                  <Trophy size={43} strokeWidth={1.7} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {activeTab !== "quiz" && activeTab !== "result" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              icon={<BookOpen size={21} />}
              label="প্রশ্ন ব্যাংক"
              value={totalQuestionCount.toLocaleString("bn-BD")}
              note="অনুশীলনের জন্য নমুনা প্রশ্ন"
            />
            <StatCard
              icon={<Award size={21} />}
              label="বিষয়"
              value={examData.subjects.length.toLocaleString("bn-BD")}
              note="বিষয়ভিত্তিক প্রস্তুতি"
            />
            <StatCard
              icon={<CheckCircle2 size={21} />}
              label="সাম্প্রতিক পরীক্ষা"
              value={examData.attempts.length.toLocaleString("bn-BD")}
              note="নমুনা পরীক্ষার রিপোর্ট"
            />
          </div>
        )}

        {activeTab === "quiz" && activeQuestion && (
          <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 dark:border-blue-900/70 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                  {selectedSubject.name} · {selectedChapter.name}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  মক টেস্ট চলছে
                </h2>
              </div>
              <div
                className={`inline-flex w-fit items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
                  secondsRemaining <= 60
                    ? "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300"
                    : "bg-blue-50 text-blue-800 dark:bg-[#021330] dark:text-blue-200"
                }`}
              >
                <Clock3 size={17} />
                {formatTime(secondsRemaining)}
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-gray-300">
                <span>
                  প্রশ্ন {(questionIndex + 1).toLocaleString("bn-BD")} /{" "}
                  {quizQuestions.length.toLocaleString("bn-BD")}
                </span>
                <span>
                  {Object.keys(answers).length.toLocaleString("bn-BD")}টি
                  উত্তর দেওয়া
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-[#021330]">
                <div
                  className="h-full rounded-full bg-blue-700 transition-all dark:bg-blue-400"
                  style={{
                    width: `${((questionIndex + 1) / quizQuestions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">
                প্রশ্ন {String(questionIndex + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900 dark:text-white sm:text-xl">
                {activeQuestion.prompt}
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {activeQuestion.options.map((option, index) => {
                  const isSelected = answers[activeQuestion.id] === index;

                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleAnswer(index)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                        isSelected
                          ? "border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/15 dark:border-blue-400 dark:bg-[#021330] dark:text-blue-100"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50 dark:border-blue-900/70 dark:bg-[#1a3564] dark:text-gray-200 dark:hover:bg-[#204477]"
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600 dark:bg-blue-950 dark:text-blue-200">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-5 dark:border-blue-900/70 sm:flex-row">
              <button
                type="button"
                onClick={() => setQuestionIndex((index) => Math.max(0, index - 1))}
                disabled={questionIndex === 0}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-blue-900/70 dark:text-gray-300 dark:hover:bg-[#204477]"
              >
                আগের প্রশ্ন
              </button>
              {questionIndex < quizQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setQuestionIndex((index) => index + 1)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  পরের প্রশ্ন <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishQuiz}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  পরীক্ষা জমা দিন <CheckCircle2 size={16} />
                </button>
              )}
            </div>
          </section>
        )}

        {activeTab === "result" && quizResult && (
          <section className="mx-auto max-w-4xl space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <Trophy size={31} />
              </div>
              <p className="mt-4 text-sm font-semibold text-blue-700 dark:text-blue-300">
                {quizResult.subjectName} · {quizResult.chapterName}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                পরীক্ষার ফলাফল
              </h2>
              <p className="mt-3 text-4xl font-extrabold text-blue-800 dark:text-blue-300">
                {quizResult.correctCount.toLocaleString("bn-BD")} /{" "}
                {quizResult.questions.length.toLocaleString("bn-BD")}
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-gray-300">
                সঠিক উত্তর
              </p>
              <button
                type="button"
                onClick={handleStartQuiz}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
              >
                <ArrowRight size={16} />
                আবার পরীক্ষা দিন
              </button>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                উত্তর পর্যালোচনা
              </h3>
              {quizResult.questions.map((question, index) => {
                const chosenAnswer = quizResult.answers[question.id];
                const isCorrect = chosenAnswer === question.answerIndex;

                return (
                  <article
                    key={question.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]"
                  >
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle2
                          size={20}
                          className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                        />
                      ) : (
                        <XCircle
                          size={20}
                          className="mt-0.5 shrink-0 text-red-500"
                        />
                      )}
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {index + 1}. {question.prompt}
                        </p>
                        <p className="mt-2 text-sm text-slate-600 dark:text-gray-300">
                          তোমার উত্তর:{" "}
                          {chosenAnswer === undefined
                            ? "উত্তর দেওয়া হয়নি"
                            : question.options[chosenAnswer]}
                        </p>
                        <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                          সঠিক উত্তর: {question.options[question.answerIndex]}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-gray-400">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {(activeTab === "mock" || activeTab === "bank" || activeTab === "results") && (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <section className="min-w-0 space-y-5 xl:col-span-2">
              <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? "bg-blue-800 text-white shadow-sm dark:bg-blue-700"
                        : "text-slate-600 hover:bg-slate-100 dark:text-gray-300 dark:hover:bg-[#021330]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === "mock" && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-700 dark:bg-[#021330] dark:text-blue-300">
                      <Target size={21} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                        নিজের মক টেস্ট তৈরি করো
                      </h2>
                      <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                        বিষয় ও অধ্যায় বেছে নিয়ে সময় ধরে পরীক্ষা দাও।
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <SubjectChapterSelector
                      subjects={examData.subjects}
                      subjectId={selectedSubjectId}
                      chapterId={selectedChapterId}
                      onSubjectChange={handleSubjectChange}
                      onChapterChange={(event) =>
                        setSelectedChapterId(event.target.value)
                      }
                    />
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl bg-slate-50 p-4 dark:bg-[#021330]/70 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-gray-300">
                      <span className="inline-flex items-center gap-2">
                        <BookOpen size={16} className="text-blue-700 dark:text-blue-300" />
                        {selectedChapter.questions.length.toLocaleString("bn-BD")}টি
                        প্রশ্ন
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Clock3 size={16} className="text-blue-700 dark:text-blue-300" />
                        {selectedChapter.durationMinutes.toLocaleString("bn-BD")} মিনিট
                      </span>
                      <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                        অধ্যায়ভিত্তিক
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleStartQuiz}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600"
                    >
                      পরীক্ষা শুরু করুন <ArrowRight size={17} />
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-slate-400 dark:text-gray-400">
                    এই পরীক্ষাটি নমুনা প্রশ্ন দিয়ে তৈরি।
                  </p>
                </div>
              )}

              {activeTab === "bank" && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-6">
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-700 dark:bg-[#021330] dark:text-blue-300">
                        <BookOpen size={21} />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                          প্রশ্ন ব্যাংক
                        </h2>
                        <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                          বিষয় ও অধ্যায় ধরে প্রশ্ন দেখো, উত্তর মিলিয়ে নাও।
                        </p>
                      </div>
                    </div>
                    <div className="mt-5">
                      <SubjectChapterSelector
                        subjects={examData.subjects}
                        subjectId={selectedSubjectId}
                        chapterId={selectedChapterId}
                        onSubjectChange={handleSubjectChange}
                        onChapterChange={(event) =>
                          setSelectedChapterId(event.target.value)
                        }
                      />
                    </div>
                    <label className="relative mt-4 block">
                      <span className="sr-only">প্রশ্ন খুঁজুন</span>
                      <Search
                        size={17}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="search"
                        value={questionSearch}
                        onChange={(event) => setQuestionSearch(event.target.value)}
                        placeholder="প্রশ্ন খুঁজুন..."
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 dark:border-blue-900/70 dark:bg-[#021330] dark:text-white dark:placeholder:text-gray-400"
                      />
                    </label>
                  </div>

                  {visibleQuestions.length > 0 ? (
                    visibleQuestions.map((question, index) => {
                      const isRevealed = revealedQuestions[question.id];

                      return (
                        <article
                          key={question.id}
                          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                              প্রশ্ন {index + 1}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-[#021330] dark:text-gray-300">
                                {question.difficulty}
                              </span>
                              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                                {question.source}
                              </span>
                            </div>
                          </div>
                          <h3 className="mt-3 font-semibold leading-6 text-slate-900 dark:text-white">
                            {question.prompt}
                          </h3>
                          <div className="mt-4 grid gap-2 sm:grid-cols-2">
                            {question.options.map((option, optionIndex) => (
                              <div
                                key={option}
                                className={`rounded-lg border px-3 py-2.5 text-sm ${
                                  isRevealed &&
                                  optionIndex === question.answerIndex
                                    ? "border-emerald-200 bg-emerald-50 font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                                    : "border-slate-100 bg-slate-50 text-slate-600 dark:border-blue-900/60 dark:bg-[#021330]/60 dark:text-gray-300"
                                }`}
                              >
                                <span className="mr-2 font-semibold opacity-60">
                                  {String.fromCharCode(65 + optionIndex)}.
                                </span>
                                {option}
                              </div>
                            ))}
                          </div>
                          {isRevealed && (
                            <p className="mt-3 rounded-xl bg-blue-50/70 p-3 text-sm leading-6 text-slate-600 dark:bg-[#021330]/70 dark:text-gray-300">
                              <span className="font-semibold text-blue-800 dark:text-blue-200">
                                ব্যাখ্যা:{" "}
                              </span>
                              {question.explanation}
                            </p>
                          )}
                          <button
                            type="button"
                            aria-expanded={Boolean(isRevealed)}
                            onClick={() =>
                              setRevealedQuestions((current) => ({
                                ...current,
                                [question.id]: !current[question.id],
                              }))
                            }
                            className="mt-4 text-sm font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
                          >
                            {isRevealed ? "উত্তর লুকাও" : "উত্তর ও ব্যাখ্যা দেখো"}
                          </button>
                        </article>
                      );
                    })
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center dark:border-blue-900 dark:bg-[#1a3564]">
                      <p className="font-semibold text-slate-800 dark:text-white">
                        কোনো প্রশ্ন পাওয়া যায়নি
                      </p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                        অন্য শব্দ দিয়ে খুঁজে দেখো।
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "results" && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564] sm:p-6">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    সাম্প্রতিক পরীক্ষার রিপোর্ট
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-gray-300">
                    ডেমো ফলাফল দেখে নিজের প্রস্তুতির ধারা বুঝে নাও।
                  </p>
                  <div className="mt-5 space-y-3">
                    {examData.attempts.map((attempt) => {
                      const percentage = Math.round(
                        (attempt.correct / attempt.total) * 100,
                      );

                      return (
                        <div
                          key={attempt.id}
                          className="rounded-xl border border-slate-100 p-4 dark:border-blue-900/70"
                        >
                          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div>
                              <h3 className="font-semibold text-slate-900 dark:text-white">
                                {attempt.title}
                              </h3>
                              <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                                {attempt.subject} · {attempt.date}
                              </p>
                            </div>
                            <span className="w-fit rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-800 dark:bg-[#021330] dark:text-blue-200">
                              {attempt.correct}/{attempt.total}
                            </span>
                          </div>
                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-[#021330]">
                            <div
                              className="h-full rounded-full bg-blue-700 dark:bg-blue-400"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            <aside className="space-y-6">
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-slate-900 dark:text-white">
                      লিডারবোর্ড
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 dark:text-gray-300">
                      এই সপ্তাহের সেরা স্কোর
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50 p-2 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                    <Trophy size={18} />
                  </div>
                </div>
                <div className="mt-5 space-y-4">
                  {examData.leaderboard.map((student) => (
                    <div
                      key={student.rank}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                          student.rank === 1
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-slate-100 text-slate-600 dark:bg-[#021330] dark:text-gray-300"
                        }`}
                      >
                        {student.rank === 1 ? (
                          <Medal size={18} />
                        ) : (
                          student.rank.toLocaleString("bn-BD")
                        )}
                      </div>
                      <p className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800 dark:text-gray-100">
                        {student.name}
                      </p>
                      <span className="text-sm font-bold text-blue-800 dark:text-blue-300">
                        {student.score}%
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-slate-400 dark:text-gray-400">
                  লিডারবোর্ডের তথ্য নমুনা।
                </p>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-blue-900/70 dark:bg-[#1a3564]">
                <div className="flex items-center gap-2">
                  <Clock3 size={18} className="text-blue-700 dark:text-blue-300" />
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    সাম্প্রতিক পরীক্ষা
                  </h2>
                </div>
                <div className="mt-4 space-y-4">
                  {examData.attempts.slice(0, 3).map((attempt) => (
                    <div
                      key={attempt.id}
                      className="flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800 dark:text-gray-100">
                          {attempt.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                          {attempt.date}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        {attempt.correct}/{attempt.total}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("results")}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
                >
                  সব রিপোর্ট <ArrowRight size={15} />
                </button>
              </section>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserExam;
