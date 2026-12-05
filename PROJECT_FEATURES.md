# প্রস্তুতি মঞ্চ — প্রজেক্ট ফিচার পরিচিতি

## ১. প্রজেক্টের সংক্ষিপ্ত পরিচয়

**প্রস্তুতি মঞ্চ (Prostoti Moncho)** একটি শিক্ষামূলক ওয়েব অ্যাপের frontend প্রজেক্ট। এর লক্ষ্য শিক্ষার্থীদের শ্রেণিভিত্তিক পড়াশোনা, বিষয় ও অধ্যায় দেখা, নমুনা প্রশ্নে অনুশীলন, পরীক্ষা দেওয়া এবং শেখার অগ্রগতি দেখার সুবিধা দেওয়া।

প্রজেক্টটি React, Vite, React Router এবং Tailwind CSS ব্যবহার করে তৈরি। শিক্ষাসামগ্রী ও কিছু ফলাফলের তথ্য `src/Data/`-এর JSON ফাইলে রাখা আছে। নিবন্ধন ও লগইনের UI থেকে `http://127.0.0.1:8000/api/`-এ API request পাঠানো হয়; এই repository-তে backend source code দেখা যায়নি।

## ২. ব্যবহারকারীর ধরন ও পেজ

### অতিথি / লগ-ইন না করা ব্যবহারকারী

- হোম পেজে প্ল্যাটফর্মের পরিচিতি ও সাইন-আপের call to action দেখতে পারেন।
- সাইন আপ ও লগইন পেজ ব্যবহার করতে পারেন।
- পড়াশোনা, পরীক্ষা ও দ্রুত প্র্যাকটিসের public route-এ গেলে লগইনের আহ্বান পান।
- public navigation ব্যবহার করতে পারেন।

### লগ-ইন করা শিক্ষার্থী

- শিক্ষার্থী ড্যাশবোর্ড দেখতে পারেন।
- পড়াশোনা, পরীক্ষা, দ্রুত প্র্যাকটিস, লিডারবোর্ড ও প্রোফাইল পেজে যেতে পারেন।
- শিক্ষার্থী navigation থেকে লগ-আউট করতে পারেন।
- মোবাইল ও ডেস্কটপ—দুই ধরনের navigation layout ব্যবহার করতে পারেন।

### অ্যাডমিন

- `/Admin/Login` route আছে, তবে বর্তমান পেজটি শুধু “Admin Login” শিরোনামের placeholder।
- আলাদা অ্যাডমিন dashboard, content management বা ব্যবহারকারী পরিচালনার ফিচার এই repository-তে পাওয়া যায়নি।

## ৩. ফিচারের বিস্তারিত

### ৩.১ হোম পেজ ও পরিচিতি

- প্ল্যাটফর্মের উদ্দেশ্য শিক্ষার্থীদের কাছে তুলে ধরা হয়।
- পড়াশোনা, পরীক্ষা, দ্রুত প্র্যাকটিস, লিডারবোর্ড ও কমিউনিটি—এই ধরনের সুবিধার পরিচিতি দেখানো হয়।
- “এখনই সাইন আপ করুন” লিংক থেকে নিবন্ধন পেজে যাওয়া যায়।
- হোম পেজে দেখানো সুবিধার কার্ডগুলো পরিচিতিমূলক; সবগুলোর জন্য আলাদা সম্পূর্ণ ফিচার বর্তমান কোডে নেই।

### ৩.২ শিক্ষার্থী নিবন্ধন

সাইন-আপ ফর্মে নিচের তথ্য চাওয়া হয়:

- নামের প্রথম ও শেষ অংশ
- ইমেইল ও মোবাইল নম্বর
- ঠিকানা ও লিঙ্গ
- শিক্ষাপ্রতিষ্ঠান ও শ্রেণি
- প্রোফাইল ছবি
- পাসওয়ার্ড ও পাসওয়ার্ড নিশ্চিতকরণ

ফর্মটি `multipart/form-data` হিসেবে `/api/register` endpoint-এ পাঠানো হয়। সফল হলে success message দেখিয়ে লগইন পেজে পাঠানোর ব্যবস্থা আছে। HTTP 422 validation error এলে field-ভিত্তিক error দেখানোর UI আছে।

**নোট:** নিবন্ধন সংরক্ষণ, password handling এবং validation-এর প্রকৃত নিয়ম backend-এর দায়িত্ব। Backend source এই repository-তে নেই।

### ৩.৩ লগইন ও লগ-আউট

- লগইন ফর্মে username অথবা email এবং password নেওয়া হয়।
- তথ্য `/api/login` endpoint-এ JSON হিসেবে পাঠানো হয়।
- সফল response থেকে token, user তথ্য ও profile image নেওয়া হয়।
- token ও user-সংক্রান্ত কিছু তথ্য `localStorage`-এ রাখা হয়।
- সফল লগইনের পরে শিক্ষার্থী dashboard-এ পাঠানো হয়।
- 401, 422 এবং server/network error-এর জন্য বার্তা দেখানোর ব্যবস্থা আছে।
- লগ-আউটের সময় token ও সংরক্ষিত user/profile তথ্য মুছে login page-এ ফেরত পাঠানো হয়।
- `authChange` এবং browser `storage` event ব্যবহার করে navigation-এ login state হালনাগাদ করা হয়।

**গুরুত্বপূর্ণ:** route guard frontend-এ token আছে কি না দেখে। এটি backend authorization-এর বিকল্প নয়; protected API-তে backend-এও token ও permission যাচাই করতে হবে।

### ৩.৪ শিক্ষার্থী ড্যাশবোর্ড

Dashboard-এ বর্তমানে একটি learning dashboard-এর UI দেখানো হয়:

- enrolled ও completed course-এর summary card
- learning hours এবং certificates-এর summary
- continue-learning course card ও progress bar
- weekly activity chart
- learning streak
- recent activity list
- daily learning goal
- course explore ও learning চালিয়ে যাওয়ার action

**বর্তমান সীমাবদ্ধতা:** dashboard-এর course, progress, activity, তারিখ, নাম, score ও goal component-এর ভেতরে sample/static value হিসেবে দেওয়া। API বা database থেকে live user data আনার সংযোগ দেখা যায়নি; button-গুলোর কিছু কেবল UI।

### ৩.৫ একাডেমিক পড়াশোনা

লগ-ইন করা শিক্ষার্থী `/User/Academic` থেকে শ্রেণিভিত্তিক content browser ব্যবহার করতে পারেন:

1. শ্রেণি নির্বাচন
2. শ্রেণির বিষয় নির্বাচন
3. বিষয়ের অধ্যায় নির্বাচন
4. অধ্যায়ের demo lesson/content দেখা

অন্য সুবিধা:

- শ্রেণির তালিকা খোঁজার search field
- breadcrumb navigation
- শ্রেণি, বিষয় ও অধ্যায়ের route parameter
- ভুল/অজানা route id হলে “পড়ার বিষয়টি পাওয়া যায়নি” বার্তা
- শ্রেণি ৬–১২ পর্যন্ত content দেওয়ার পরিচিতি

পাঠ্যবস্তু `src/Data/ClassContent.json` থেকে আসে। অধ্যায়ের lesson-গুলো demo content হিসেবে চিহ্নিত; এখানে lesson completion বা progress database-এ সংরক্ষণের ব্যবস্থা দেখা যায়নি।

Public `/Academic` পেজে সরাসরি পাঠ্যসামগ্রী দেখানোর পরিবর্তে sign-in আহ্বান করা হয়।

### ৩.৬ পরীক্ষা ও প্রশ্ন ব্যাংক

শিক্ষার্থী পরীক্ষার পেজে:

- বিষয় ও অধ্যায় নির্বাচন করতে পারেন।
- অধ্যায়ভিত্তিক timed mock test শুরু করতে পারেন।
- প্রশ্নের উত্তর বেছে নিয়ে পরের প্রশ্নে যেতে পারেন।
- বাকি সময় ও কতটি প্রশ্নের উত্তর দেওয়া হয়েছে দেখতে পারেন।
- সময় শেষ হলে বা পরীক্ষা জমা দিলে ফলাফল দেখতে পারেন।
- সঠিক উত্তর, নিজের উত্তর এবং ব্যাখ্যা দেখতে পারেন।
- প্রশ্ন ব্যাংকের প্রশ্ন খুঁজতে পারেন এবং উত্তর/ব্যাখ্যা প্রকাশ করতে পারেন।
- রিপোর্ট tab-এ sample সাম্প্রতিক পরীক্ষার ফলাফল দেখতে পারেন।

প্রশ্ন ও sample attempt `src/Data/Exam.json`-এ রাখা। বর্তমান UI-তে প্রদর্শিত quiz result বর্তমান session-এর state-এ তৈরি হয়; attempt স্থায়ীভাবে server/database-এ save করার সংযোগ দেখা যায়নি। রিপোর্টের সাম্প্রতিক ফলাফলও JSON sample data।

Public `/Exam` পেজে sign-in আহ্বান দেখানো হয়।

### ৩.৭ দ্রুত প্র্যাকটিস

শিক্ষার্থী:

- গণিত, বিজ্ঞান, ইংরেজি ও বাংলা বিষয় থেকে practice set দেখতে পারেন।
- বিষয় filter এবং search ব্যবহার করে set খুঁজতে পারেন।
- একটি set শুরু করে একাধিক choice-ভিত্তিক প্রশ্নের উত্তর দিতে পারেন।
- উত্তর নির্বাচন করার পর সঠিক/ভুল feedback দেখতে পারেন।
- প্রশ্নের অগ্রগতি ও score দেখতে পারেন।
- set শেষ হলে ফলাফল দেখতে পারেন এবং practice বন্ধ করতে পারেন।

Practice set ও প্রশ্ন `src/Data/Practice.json` থেকে আসে। score বর্তমান page state-এ হিসাব হয়; স্থায়ী attempt history বা backend synchronization দেখা যায়নি।

Public `/Practice` পেজে sign-in আহ্বান দেখানো হয়।

### ৩.৮ লিডারবোর্ড

- শিক্ষার্থীদের ranking list এবং প্রথম তিনজনের podium layout দেখানো হয়।
- এই সপ্তাহ, এই মাস ও সর্বমোট—এই তিনটি সময়সীমা বেছে নেওয়া যায়।
- নির্বাচিত সময়ের score/XP অনুযায়ী তালিকা sort হয়।
- অংশগ্রহণকারীর সংখ্যা, গড় score এবং শীর্ষ শিক্ষার্থীর streak দেখানো হয়।
- শিক্ষার্থীর নাম, শ্রেণি, streak ও score `src/Data/Leaderboard.json` থেকে আসে।

**বর্তমান সীমাবদ্ধতা:** এটি sample leaderboard; score বা ranking live activity থেকে গণনা করে আনা হয় না।

### ৩.৯ শিক্ষার্থী প্রোফাইল

Profile page-এ local storage-এ থাকা user তথ্য থেকে নিচের তথ্য দেখানো হয়:

- নাম ও profile image
- email, mobile, address ও gender
- শ্রেণি এবং শিক্ষাপ্রতিষ্ঠান
- profile completion percentage

UI-তে তথ্য সম্পাদনার form আছে। তবে save action কেবল page-এর preview state বদলায়; স্পষ্টভাবে জানানো হয় যে তথ্য server-এ save হয় না। Profile থেকে পড়াশোনা ও practice page-এ যাওয়ার link-ও আছে।

### ৩.১০ Theme, navigation ও layout

- Desktop sidebar এবং mobile navigation আছে।
- Login state অনুযায়ী public/protected navigation দেখানো হয়।
- Sidebar খোলা/বন্ধ করার UI আছে।
- Light/dark theme switch আছে।
- Theme preference `localStorage`-এ রাখা হয়।
- Tailwind CSS class দিয়ে responsive layout এবং dark theme styling করা হয়েছে।

## ৪. Route-এর সারাংশ

| Route | প্রবেশাধিকার | পেজ/কাজ |
|---|---|---|
| `/` | সবার জন্য | হোম পেজ |
| `/Academic` | সবার জন্য | Sign-in prompt |
| `/Exam` | সবার জন্য | Sign-in prompt |
| `/Practice` | সবার জন্য | Sign-in prompt |
| `/Login` | সবার জন্য | শিক্ষার্থী লগইন |
| `/SignUp` | সবার জন্য | শিক্ষার্থী নিবন্ধন |
| `/User/Index` | লগ-ইন প্রয়োজন | শিক্ষার্থী dashboard |
| `/User/Academic/...` | লগ-ইন প্রয়োজন | শ্রেণি, বিষয়, অধ্যায় ও পাঠ |
| `/User/Exam` | লগ-ইন প্রয়োজন | Mock test, question bank ও report |
| `/User/Practice` | লগ-ইন প্রয়োজন | বিষয়ভিত্তিক practice set |
| `/User/LeaderBoard` | লগ-ইন প্রয়োজন | sample leaderboard |
| `/User/Profile` | লগ-ইন প্রয়োজন | শিক্ষার্থী profile |
| `/User/Logout` | লগ-ইন প্রয়োজন | logout |
| `/Admin/Login` | route আছে | Placeholder admin login page |

## ৫. Data source ও persistence

| তথ্য | বর্তমান উৎস/আচরণ |
|---|---|
| শ্রেণি, বিষয়, অধ্যায় ও lesson | `src/Data/ClassContent.json` |
| পরীক্ষা/প্রশ্ন ব্যাংক ও sample attempt | `src/Data/Exam.json` |
| Practice set ও প্রশ্ন | `src/Data/Practice.json` |
| Leaderboard-এর sample শিক্ষার্থী ও score | `src/Data/Leaderboard.json` |
| Signup/Login | `127.0.0.1:8000/api/`-এর API endpoint-এ request |
| Login token ও user profile | `localStorage` |
| Theme preference | `localStorage` |
| Dashboard-এর course, activity, goal ও summary | component-এ hard-coded demo value |
| Profile edit | শুধু frontend preview state; server-এ save নয় |
| Exam/practice result | page state; স্থায়ী database সংরক্ষণ দেখা যায়নি |

## ৬. Database design-এর জন্য প্রাসঙ্গিক entity

Repository-তে database schema নেই। Database design করার সময় app-এ বর্তমানে দেখা বা ভবিষ্যতে দরকার হতে পারে এমন entity:

- **Users / Students:** নাম, email, phone, profile, শ্রেণি, প্রতিষ্ঠান
- **Classes, Subjects, Chapters, Lessons:** একাডেমিক hierarchy ও পাঠ্যবস্তু
- **Exam questions, options, attempts, answers:** পরীক্ষা এবং ফলাফল সংরক্ষণ
- **Practice sets, questions, attempts, answers:** practice content ও শিক্ষার্থীর ফল
- **Leaderboard scores / activity:** score, সময়সীমা ও streak-এর উৎস
- **Learning activity / progress:** lesson completion, study time, daily goal
- **Roles / permissions:** শিক্ষার্থী ও ভবিষ্যৎ admin access

এগুলো database-এর প্রস্তাবিত ধারণা; বর্তমান frontend repository-তে এই entity-গুলোর জন্য database table বা backend implementation আছে—এমন দাবি নয়।

## ৭. বর্তমান পর্যায় ও পরবর্তী কাজ

বর্তমান প্রজেক্টে মূলত frontend page, navigation এবং কিছু interactive demo flow রয়েছে। বাস্তব ব্যবহারকারীর তথ্য ও শেখার ফলাফল নির্ভরযোগ্যভাবে সংরক্ষণ করতে পরবর্তী ধাপে প্রয়োজন হবে:

1. Backend API ও database schema তৈরি।
2. JSON demo content-কে backend/database থেকে আনার পরিকল্পনা।
3. Exam/practice attempt, answer ও score server-এ সংরক্ষণ।
4. Dashboard ও leaderboard-কে প্রকৃত user activity-এর সঙ্গে যুক্ত করা।
5. Profile edit API যুক্ত করা।
6. Backend-এ authentication ও role-based authorization নিশ্চিত করা।
7. Admin login-এর পরে admin dashboard ও content management বাস্তবায়ন।

## ৮. তথ্য যাচাইয়ের নোট

এই ডকুমেন্টটি repository-তে থাকা React routes, components এবং `src/Data/` JSON ফাইল দেখে তৈরি। UI-তে লেখা বা hard-coded sample value-কে live backend functionality হিসেবে ধরা হয়নি। Backend source, database schema এবং deployed service এই repository-তে যাচাই করা যায়নি।
