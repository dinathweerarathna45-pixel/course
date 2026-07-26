"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";

interface UserProfile {
  name: string;
  age: number;
  idNumber: string;
  role: string;
  email: string;
  course: string;
}

interface KidsVideo {
  id: string;
  title: string;
  category: string;
  duration: string;
  ageGroup: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  isYoutube?: boolean;
}

const KIDS_VIDEOS: KidsVideo[] = [
  {
    id: "v1",
    title: "3D Animated Adventure - Big Buck Bunny",
    category: "Cartoon & Story",
    duration: "9:56",
    ageGroup: "Ages 3-10",
    description: "A fun and heartwarming 3D animated story following friendly forest animals on an exciting adventure.",
    thumbnail: "/kids_video_thumb.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    id: "v2",
    title: "The Alphabet & Phonics Song",
    category: "Alphabet & Reading",
    duration: "3:45",
    ageGroup: "Ages 2-6",
    description: "Sing along with fun characters to learn ABC letters, sounds, and phonics vocabulary!",
    thumbnail: "/kids_video_thumb.png",
    videoUrl: "https://www.youtube-nocookie.com/embed/tVlcKp3bWH8",
    isYoutube: true,
  },
  {
    id: "v3",
    title: "Counting & Numbers Adventure",
    category: "Math & Numbers",
    duration: "4:12",
    ageGroup: "Ages 3-8",
    description: "Interactive counting cartoon where kids learn numbers from 1 to 20 with music and animations.",
    thumbnail: "/kids_video_thumb.png",
    videoUrl: "https://www.youtube-nocookie.com/embed/ea4-5mrzGfE",
    isYoutube: true,
  },
  {
    id: "v4",
    title: "Junior Science: How Planets Orbit",
    category: "Science & Space",
    duration: "5:30",
    ageGroup: "Ages 5-12",
    description: "Explore the solar system, colorful planets, stars, and space gravity in a fun kid-friendly way.",
    thumbnail: "/kids_video_thumb.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
];

const PRESET_USERS: UserProfile[] = [
  {
    name: "John Doe",
    age: 22,
    idNumber: "ID1001",
    role: "Undergraduate",
    email: "john.doe@course.edu",
    course: "Computer Science & AI",
  },
  {
    name: "Sarah Smith",
    age: 25,
    idNumber: "ID1002",
    role: "Postgraduate",
    email: "sarah.s@course.edu",
    course: "Data Science & Analytics",
  },
  {
    name: "Alex Johnson",
    age: 20,
    idNumber: "ID1003",
    role: "Undergraduate",
    email: "alex.j@course.edu",
    course: "Fullstack Web Engineering",
  },
];

const BACKGROUND_PRESETS = [
  { name: "Default Kids Photo", url: "/kids_bg_photo.png" },
  { name: "Colorful Video Poster", url: "/kids_video_thumb.png" },
  { name: "Space Stars", url: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1600&auto=format&fit=crop" },
  { name: "Playful Gradient", url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1600&auto=format&fit=crop" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // Custom Background Photo state
  const [currentBgPhoto, setCurrentBgPhoto] = useState<string>("/kids_bg_photo.png");
  const [customBgName, setCustomBgName] = useState<string>("Default Kids Photo");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Login form state
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [idNumber, setIdNumber] = useState("");

  // Registration form state
  const [regName, setRegName] = useState("");
  const [regAge, setRegAge] = useState("");
  const [regIdNumber, setRegIdNumber] = useState("");
  const [regCourse, setRegCourse] = useState("Computer Science & AI");

  // User database & session state
  const [userList, setUserList] = useState<UserProfile[]>(PRESET_USERS);
  const [loggedInUser, setLoggedInUser] = useState<UserProfile | null>(null);
  const [loginTime, setLoginTime] = useState<string | null>(null);

  // Video State
  const [selectedVideo, setSelectedVideo] = useState<KidsVideo>(KIDS_VIDEOS[0]);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeVideoCategory, setActiveVideoCategory] = useState<string>("All");

  // Status & validation states
  const [errors, setErrors] = useState<{ name?: string; age?: string; idNumber?: string; general?: string }>({});
  const [regSuccessMsg, setRegSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle Custom Photo Upload from User's Device
  const handleCustomPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const photoUrl = URL.createObjectURL(file);
      setCurrentBgPhoto(photoUrl);
      setCustomBgName(file.name);
    }
  };

  // Quick helper to fill form with demo user
  const handleQuickFill = (user: UserProfile) => {
    setName(user.name);
    setAge(user.age.toString());
    setIdNumber(user.idNumber);
    setErrors({});
  };

  // Validate Login Form
  const validateLoginForm = () => {
    const errs: { name?: string; age?: string; idNumber?: string; general?: string } = {};

    if (!name.trim()) {
      errs.name = "Full name is required";
    } else if (name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters";
    }

    if (!age) {
      errs.age = "Age is required";
    } else {
      const parsedAge = parseInt(age, 10);
      if (isNaN(parsedAge) || parsedAge < 16 || parsedAge > 120) {
        errs.age = "Please enter a valid age between 16 and 120";
      }
    }

    if (!idNumber.trim()) {
      errs.idNumber = "ID Number is required";
    } else if (idNumber.trim().length < 4) {
      errs.idNumber = "ID Number must be at least 4 characters";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Handle Login & Details Verification
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateLoginForm()) return;

    setIsSubmitting(true);
    setErrors({});

    setTimeout(() => {
      const cleanName = name.trim().toLowerCase();
      const cleanAge = parseInt(age, 10);
      const cleanId = idNumber.trim().toLowerCase();

      // Find matching user record
      const matchedUser = userList.find(
        (u) =>
          u.name.toLowerCase() === cleanName &&
          u.age === cleanAge &&
          u.idNumber.toLowerCase() === cleanId
      );

      setIsSubmitting(false);

      if (matchedUser) {
        setLoggedInUser(matchedUser);
        setLoginTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      } else {
        setErrors({
          general:
            "Authentication failed: Details do not match any registered student account. Please verify your Name, Age, and ID Number, or use the Registration tab to create an account.",
        });
      }
    }, 600);
  };

  // Handle New Registration
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; age?: string; idNumber?: string; general?: string } = {};

    if (!regName.trim()) errs.name = "Name is required";
    if (!regAge || isNaN(parseInt(regAge, 10)) || parseInt(regAge, 10) < 16) {
      errs.age = "Valid age (16+) required";
    }
    if (!regIdNumber.trim()) errs.idNumber = "ID Number is required";

    // Check if ID already exists
    if (userList.some((u) => u.idNumber.toLowerCase() === regIdNumber.trim().toLowerCase())) {
      errs.idNumber = "This ID Number is already registered";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const newUser: UserProfile = {
      name: regName.trim(),
      age: parseInt(regAge, 10),
      idNumber: regIdNumber.trim(),
      role: "Student",
      email: `${regName.trim().toLowerCase().replace(/\s+/g, ".")}@course.edu`,
      course: regCourse,
    };

    setUserList((prev) => [...prev, newUser]);
    setRegSuccessMsg(`Successfully registered ${newUser.name}! You can now log in using ID: ${newUser.idNumber}`);
    
    // Auto populate login form
    setName(newUser.name);
    setAge(newUser.age.toString());
    setIdNumber(newUser.idNumber);

    // Reset register form & switch tab after delay
    setRegName("");
    setRegAge("");
    setRegIdNumber("");
    setErrors({});

    setTimeout(() => {
      setActiveTab("login");
      setRegSuccessMsg("");
    }, 2000);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setLoginTime(null);
    setName("");
    setAge("");
    setIdNumber("");
    setErrors({});
  };

  const categories = ["All", "Cartoon & Story", "Alphabet & Reading", "Math & Numbers", "Science & Space"];

  const filteredVideos = activeVideoCategory === "All" 
    ? KIDS_VIDEOS 
    : KIDS_VIDEOS.filter((v) => v.category === activeVideoCategory);

  return (
    <div className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white relative bg-slate-950">
      {/* HIGH-VISIBILITY FULL PAGE BACKGROUND PHOTO */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-all duration-700">
        <img
          src={currentBgPhoto}
          alt="User Background Photo"
          className="w-full h-full object-cover filter brightness-70 contrast-110"
        />
        {/* Semi-transparent gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/80 to-slate-950/95" />
      </div>

      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-900/75 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-600 to-violet-500 flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/30 text-white">
              CP
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight text-white">Course & Kids Portal</h1>
              <p className="text-xs text-amber-300 font-medium">Background Photo: {customBgName}</p>
            </div>
          </div>

          {/* BACKGROUND PHOTO CONTROLLER BAR */}
          <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-700/80 shadow-lg">
            <span className="text-[11px] font-bold text-amber-400 pl-2 hidden sm:inline">🖼️ Background Photo:</span>
            
            {/* Upload Button */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleCustomPhotoUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>📁 Upload Your Photo</span>
            </button>

            {/* Quick Preset Selector */}
            <select
              value={currentBgPhoto}
              onChange={(e) => {
                setCurrentBgPhoto(e.target.value);
                const selected = BACKGROUND_PRESETS.find((p) => p.url === e.target.value);
                if (selected) setCustomBgName(selected.name);
              }}
              className="bg-slate-800 text-xs font-semibold text-slate-200 border border-slate-700 rounded-xl px-2 py-1 focus:outline-none cursor-pointer"
            >
              {BACKGROUND_PRESETS.map((preset) => (
                <option key={preset.url} value={preset.url}>
                  {preset.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            {loggedInUser ? (
              <div className="flex items-center gap-3 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700/60">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-slate-300 font-medium">{loggedInUser.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 hover:text-rose-200 px-2.5 py-1 rounded-full transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700/60 shadow">
                🔒 Security Verified
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 flex flex-col justify-center space-y-12 z-10">
        {loggedInUser ? (
          /* AUTHENTICATED STUDENT DASHBOARD */
          <div className="space-y-8 animate-fade-in">
            {/* Success Banner */}
            <div className="bg-gradient-to-r from-emerald-950/90 via-slate-900/90 to-slate-900/90 border border-emerald-500/40 rounded-2xl p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-2xl font-bold">
                    ✓
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded-md border border-emerald-500/30">
                        Verification Passed
                      </span>
                      <span className="text-xs text-slate-400">Login time: {loginTime}</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-white mt-1">
                      Welcome back, {loggedInUser.name}!
                    </h2>
                    <p className="text-sm text-slate-300">
                      Your identity and credentials have been verified successfully. Access granted to course materials.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700 transition-colors self-start md:self-auto"
                >
                  Log Out
                </button>
              </div>
            </div>

            {/* Dashboard Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Profile Card */}
              <div className="bg-slate-900/85 border border-slate-700/80 rounded-2xl p-6 shadow-2xl flex flex-col justify-between backdrop-blur-xl">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Student Badge</span>
                    <span className="text-xs font-mono bg-indigo-950 text-indigo-300 border border-indigo-800/60 px-2 py-0.5 rounded">
                      {loggedInUser.idNumber}
                    </span>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-2xl font-black text-white mb-4 shadow-md">
                    {loggedInUser.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-bold text-white">{loggedInUser.name}</h3>
                  <p className="text-xs text-slate-400">{loggedInUser.email}</p>

                  <div className="mt-4 pt-4 border-t border-slate-800 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Age:</span>
                      <span className="text-slate-200 font-medium">{loggedInUser.age} years old</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Role:</span>
                      <span className="text-slate-200 font-medium">{loggedInUser.role}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Program:</span>
                      <span className="text-indigo-300 font-medium">{loggedInUser.course}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Active Student Status</span>
                  </div>
                </div>
              </div>

              {/* Course Progress */}
              <div className="bg-slate-900/85 border border-slate-700/80 rounded-2xl p-6 shadow-2xl md:col-span-2 flex flex-col justify-between backdrop-blur-xl">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Enrolled Program & Modules</h3>
                  <p className="text-xs text-slate-400 mb-6">Current active term schedule and learning resources</p>

                  <div className="space-y-4">
                    <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                      <div className="flex justify-between items-center mb-2">
                        <div>
                          <h4 className="font-semibold text-white text-sm">{loggedInUser.course}</h4>
                          <p className="text-xs text-slate-400">Core Specialization Module • Semester 1</p>
                        </div>
                        <span className="text-xs font-semibold text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-800/50">
                          In Progress
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-2 rounded-full w-3/4" />
                      </div>
                      <div className="flex justify-between text-xs text-slate-400 mt-2">
                        <span>75% Completed</span>
                        <span>12 / 16 Modules</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                        <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Next Lecture</span>
                        <h5 className="text-sm font-semibold text-slate-200 mt-1">Advanced Algorithms & Verification</h5>
                        <p className="text-xs text-indigo-400 mt-2 font-mono">Tomorrow @ 10:00 AM</p>
                      </div>

                      <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                        <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Assignments</span>
                        <h5 className="text-sm font-semibold text-slate-200 mt-1">Lab Project 03 - Auth Flow</h5>
                        <p className="text-xs text-emerald-400 mt-2 font-mono">Submitted & Verified ✓</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
                  <span>Student ID: <strong className="text-slate-300">{loggedInUser.idNumber}</strong></span>
                  <span className="text-indigo-400 hover:underline cursor-pointer">View Full Course Syllabus →</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* LOGIN / VERIFICATION FORM AREA */
          <div className="max-w-xl mx-auto w-full space-y-6">
            {/* Title Header */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-950/90 border border-indigo-700/80 text-indigo-300 text-xs font-semibold backdrop-blur-md shadow">
                <span>🔐 Student Identity Verification Portal</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl drop-shadow-lg">
                User Verification Login
              </h2>
              <p className="text-sm text-slate-200 max-w-md mx-auto drop-shadow">
                Enter your registered <strong className="text-amber-300">Name</strong>, <strong className="text-amber-300">Age</strong>, and <strong className="text-amber-300">ID Number</strong> to check details and log in.
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex bg-slate-900/90 backdrop-blur-xl p-1 rounded-xl border border-slate-700/80 shadow-xl">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("login");
                  setErrors({});
                }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === "login"
                    ? "bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Log In & Check Details
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("register");
                  setErrors({});
                }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === "register"
                    ? "bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Register New Student ID
              </button>
            </div>

            {/* Card Container */}
            <div className="bg-slate-900/90 border border-slate-700/90 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-2xl relative">
              {/* Registration Success Notification */}
              {regSuccessMsg && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-xs sm:text-sm font-medium animate-fade-in flex items-start gap-3 shadow-lg">
                  <span className="text-emerald-400 font-bold text-base">✓</span>
                  <span>{regSuccessMsg}</span>
                </div>
              )}

              {/* General Error Banner */}
              {errors.general && (
                <div className="mb-6 p-4 rounded-xl bg-rose-950/90 border border-rose-500/50 text-rose-200 text-xs sm:text-sm animate-fade-in flex items-start gap-3 shadow-lg">
                  <span className="text-rose-400 font-bold text-base">⚠️</span>
                  <span>{errors.general}</span>
                </div>
              )}

              {activeTab === "login" ? (
                /* LOGIN FORM */
                <form onSubmit={handleLoginSubmit} className="space-y-5">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="user-name" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
                      1. Enter Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="user-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950/90 border ${
                        errors.name ? "border-rose-500/80 focus:ring-rose-500" : "border-slate-700 focus:border-indigo-500"
                      } text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all`}
                    />
                    {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
                  </div>

                  {/* Age Input */}
                  <div>
                    <label htmlFor="user-age" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
                      2. Enter Age <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="user-age"
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 22"
                      min="16"
                      max="120"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950/90 border ${
                        errors.age ? "border-rose-500/80 focus:ring-rose-500" : "border-slate-700 focus:border-indigo-500"
                      } text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all`}
                    />
                    {errors.age && <p className="text-xs text-rose-400 mt-1">{errors.age}</p>}
                  </div>

                  {/* ID Number Input */}
                  <div>
                    <label htmlFor="user-id" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
                      3. Enter ID Number <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="user-id"
                      type="text"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      placeholder="e.g. ID1001"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950/90 border ${
                        errors.idNumber ? "border-rose-500/80 focus:ring-rose-500" : "border-slate-700 focus:border-indigo-500"
                      } text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all font-mono`}
                    />
                    {errors.idNumber && <p className="text-xs text-rose-400 mt-1">{errors.idNumber}</p>}
                  </div>

                  {/* Submit / Check Details Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/40 hover:shadow-indigo-600/60 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Verifying Student Credentials...</span>
                      </>
                    ) : (
                      <>
                        <span>Check Details & Log In</span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* REGISTRATION FORM */
                <form onSubmit={handleRegisterSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="reg-name" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
                    />
                    {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="reg-age" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
                        Age <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="reg-age"
                        type="number"
                        value={regAge}
                        onChange={(e) => setRegAge(e.target.value)}
                        placeholder="Age"
                        min="16"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
                      />
                      {errors.age && <p className="text-xs text-rose-400 mt-1">{errors.age}</p>}
                    </div>

                    <div>
                      <label htmlFor="reg-id" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
                        Assign ID Number <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="reg-id"
                        type="text"
                        value={regIdNumber}
                        onChange={(e) => setRegIdNumber(e.target.value)}
                        placeholder="e.g. ID9999"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all font-mono"
                      />
                      {errors.idNumber && <p className="text-xs text-rose-400 mt-1">{errors.idNumber}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reg-course" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
                      Select Course Program
                    </label>
                    <select
                      id="reg-course"
                      value={regCourse}
                      onChange={(e) => setRegCourse(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
                    >
                      <option value="Computer Science & AI">Computer Science & AI</option>
                      <option value="Data Science & Analytics">Data Science & Analytics</option>
                      <option value="Fullstack Web Engineering">Fullstack Web Engineering</option>
                      <option value="Cyber Security Essentials">Cyber Security Essentials</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/40 transition-all cursor-pointer"
                  >
                    Register Student Record
                  </button>
                </form>
              )}

              {/* DEMO ACCOUNTS QUICK-FILL SECTION */}
              <div className="mt-8 pt-6 border-t border-slate-800/80">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    💡 Quick Test Demo Credentials:
                  </span>
                  <span className="text-xs text-slate-400">Click to autofill</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {userList.slice(0, 3).map((user) => (
                    <button
                      key={user.idNumber}
                      type="button"
                      onClick={() => handleQuickFill(user)}
                      className="text-left p-2.5 rounded-xl bg-slate-950/80 border border-slate-700/80 hover:border-amber-400 hover:bg-indigo-950/50 transition-all group cursor-pointer"
                    >
                      <div className="text-xs font-semibold text-slate-200 group-hover:text-amber-300">
                        {user.name}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        Age: {user.age} • {user.idNumber}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CHILDREN'S EDUCATIONAL VIDEO SECTION WITH BACKGROUND PHOTO */}
        <section className="relative rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden border border-slate-700/80">
          {/* Section Background Photo */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <img
              src={currentBgPhoto}
              alt="Kids Learning Background Photo"
              className="w-full h-full object-cover filter brightness-90 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
          </div>

          <div className="relative z-10 space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/30 border border-amber-400/60 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-md shadow-md">
                  <span>🎬 Children's Video Hub</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white drop-shadow-md">Interactive Educational Videos</h3>
                <p className="text-sm text-slate-200 drop-shadow">
                  Fun 3D cartoons, nursery rhymes, counting lessons, and junior science for kids!
                </p>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveVideoCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer backdrop-blur-md ${
                      activeVideoCategory === cat
                        ? "bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/40 scale-105"
                        : "bg-slate-900/80 text-slate-200 border border-slate-700/80 hover:bg-slate-800"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Video Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {filteredVideos.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => {
                    setSelectedVideo(vid);
                    setIsVideoModalOpen(true);
                  }}
                  className="group bg-slate-950/90 border border-slate-700/80 hover:border-amber-400 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col backdrop-blur-md"
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                    <Image
                      src={vid.thumbnail}
                      alt={vid.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-xl shadow-xl shadow-amber-400/50 group-hover:scale-110 transition-transform">
                        ▶
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[11px] font-mono px-2 py-0.5 rounded">
                      {vid.duration}
                    </span>
                    <span className="absolute top-2 left-2 bg-indigo-950/90 text-indigo-300 border border-indigo-800/60 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {vid.ageGroup}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="text-[11px] text-amber-400 font-semibold">{vid.category}</span>
                      <h4 className="text-sm font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                        {vid.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">{vid.description}</p>
                    <div className="pt-2 border-t border-slate-800 text-xs font-semibold text-amber-400 flex items-center gap-1">
                      <span>Watch Kids Video</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* VIDEO PLAYER MODAL */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
                  {selectedVideo.category}
                </span>
                <h3 className="font-bold text-white text-sm sm:text-base truncate max-w-md">
                  {selectedVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Video Screen Container */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              {selectedVideo.isYoutube ? (
                <iframe
                  src={`${selectedVideo.videoUrl}?autoplay=1`}
                  title={selectedVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            {/* Modal Footer & Details */}
            <div className="p-5 bg-slate-900 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-white">{selectedVideo.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{selectedVideo.description}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono bg-indigo-950 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-800/60">
                    Target: {selectedVideo.ageGroup}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 z-10">
        <p>© 2026 Student Course & Children Learning Portal • Verified Identity System</p>
      </footer>
    </div>
  );
}


