import { courseCategories } from "@/config";
import { useContext, useEffect } from "react";
import { StudentContext } from "@/context/student-context";
import { checkCoursePurchaseInfoService, fetchStudentViewCourseListService } from "@/services";
import { AuthContext } from "@/context/auth-context";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Code2, Database, Cpu, Globe, Shield, Smartphone, Gamepad2, Terminal, BookOpen } from "lucide-react";

const categoryIcons = {
  "web-development": Code2,
  "backend-development": Terminal,
  "data-science": Database,
  "machine-learning": Cpu,
  "artificial-intelligence": Cpu,
  "cloud-computing": Globe,
  "cyber-security": Shield,
  "mobile-development": Smartphone,
  "game-development": Gamepad2,
  "software-engineering": BookOpen,
};

function StudentHomePage() {
  const { studentViewCoursesList, setStudentViewCoursesList } = useContext(StudentContext);
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleNavigateToCoursesPage(getCurrentId) {
    sessionStorage.removeItem("filters");
    sessionStorage.setItem("filters", JSON.stringify({ category: [getCurrentId] }));
    navigate("/courses");
  }

  async function fetchAllStudentViewCourses() {
    const response = await fetchStudentViewCourseListService();
    if (response?.success) setStudentViewCoursesList(response?.data);
  }

  async function handleCourseNavigate(getCurrentCourseId) {
    const response = await checkCoursePurchaseInfoService(getCurrentCourseId, auth?.user?._id);
    if (response?.success) {
      if (response?.data) navigate(`/course-progress/${getCurrentCourseId}`);
      else navigate(`/course/details/${getCurrentCourseId}`);
    }
  }

  useEffect(() => { fetchAllStudentViewCourses(); }, []);

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#09090b" }}>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden px-6 pt-24 pb-28 md:pt-32 md:pb-36">
        {/* Subtle radial glow behind headline */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(255,255,255,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-3xl mx-auto text-center">
          {/* Social proof badge */}
          <div className="inline-flex items-center gap-2 border border-zinc-800 bg-zinc-900 rounded-full px-3 py-1 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-zinc-400 font-medium">Trusted by 10,000+ learners worldwide</span>
          </div>

          <h1
            className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-6"
            style={{
              background: "linear-gradient(180deg, #ffffff 60%, #71717a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Build skills that<br />move you forward
          </h1>

          <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Expert-led courses in development, design, and data — learn at your own pace, on your own terms.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate("/courses")}
              className="inline-flex items-center gap-2 bg-white text-zinc-950 px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-zinc-100 transition-colors"
            >
              Browse all courses
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate("/student-courses")}
              className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-300 px-6 py-2.5 rounded-lg text-sm font-medium hover:border-zinc-500 hover:text-white transition-colors"
            >
              My learning
            </button>
          </div>

          {/* Stats row */}
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8">
            {[
              { value: "500+", label: "Courses" },
              { value: "50+", label: "Expert instructors" },
              { value: "4.8★", label: "Average rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-zinc-800/60" />

      {/* ── CATEGORIES ── */}
      <section className="px-6 py-14">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-baseline justify-between mb-7">
            <h2 className="text-base font-semibold text-white">Browse by category</h2>
            <span className="text-xs text-zinc-600">{courseCategories.length} categories</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {courseCategories.map((categoryItem) => {
              const Icon = categoryIcons[categoryItem.id] || BookOpen;
              return (
                <button
                  key={categoryItem.id}
                  onClick={() => handleNavigateToCoursesPage(categoryItem.id)}
                  className="group flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-600 hover:bg-zinc-800 transition-all text-left"
                >
                  <Icon className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 transition-colors flex-shrink-0" />
                  <span className="text-xs text-zinc-400 group-hover:text-white transition-colors leading-snug">
                    {categoryItem.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-zinc-800/60" />

      {/* ── FEATURED COURSES ── */}
      <section className="px-6 py-14">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-base font-semibold text-white">Featured courses</h2>
              <p className="text-xs text-zinc-600 mt-0.5">Hand-picked by our team</p>
            </div>
            <button
              onClick={() => navigate("/courses")}
              className="text-xs text-zinc-500 hover:text-white flex items-center gap-1 transition-colors border border-zinc-800 hover:border-zinc-600 px-3 py-1.5 rounded-lg"
            >
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {studentViewCoursesList && studentViewCoursesList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {studentViewCoursesList.map((courseItem) => (
                <div
                  key={courseItem._id}
                  onClick={() => handleCourseNavigate(courseItem?._id)}
                  className="group border border-zinc-800 rounded-xl overflow-hidden cursor-pointer hover:border-zinc-600 transition-all bg-zinc-900 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
                >
                  <div className="aspect-video overflow-hidden bg-zinc-800 relative">
                    <img
                      src={courseItem?.image}
                      alt={courseItem?.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    {/* Level badge */}
                    <span className="absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-black/60 text-zinc-300 px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {courseItem?.level}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-white text-[14px] leading-snug mb-1.5 group-hover:text-zinc-100">
                      {courseItem?.title}
                    </h3>
                    <p className="text-xs text-zinc-500 mb-3">by {courseItem?.instructorName}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-white">${courseItem?.pricing}</p>
                      <span className="text-[10px] text-zinc-600 border border-zinc-800 px-2 py-0.5 rounded-full">
                        {courseItem?.curriculum?.length} lectures
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border border-zinc-800 rounded-xl">
              <p className="text-zinc-600 text-sm">No courses available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-zinc-800 px-6 py-8 mt-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-white flex items-center justify-center">
              <BookOpen className="h-2.5 w-2.5 text-black" />
            </div>
            <span className="text-sm font-semibold text-white">SkillBridge</span>
          </div>
          <p className="text-xs text-zinc-600">© 2026 SkillBridge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default StudentHomePage;