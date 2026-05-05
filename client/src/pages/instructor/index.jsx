import InstructorCourses from "@/components/instructor-view/courses";
import InstructorDashboard from "@/components/instructor-view/dashboard";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import { fetchInstructorCourseListService } from "@/services";
import { BarChart2, BookOpen, LogOut } from "lucide-react";
import { useContext, useEffect, useState } from "react";

function InstructorDashboardpage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { resetCredentials } = useContext(AuthContext);
  const { instructorCoursesList, setInstructorCoursesList } = useContext(InstructorContext);

  async function fetchAllCourses() {
    const response = await fetchInstructorCourseListService();
    if (response?.success) setInstructorCoursesList(response?.data);
  }

  useEffect(() => { fetchAllCourses(); }, []);

  const menuItems = [
    {
      icon: BarChart2,
      label: "Dashboard",
      value: "dashboard",
      component: <InstructorDashboard listOfCourses={instructorCoursesList} />,
    },
    {
      icon: BookOpen,
      label: "Courses",
      value: "courses",
      component: <InstructorCourses listOfCourses={instructorCoursesList} />,
    },
  ];

  function handleLogout() {
    resetCredentials();
    sessionStorage.clear();
  }

  return (
    <div className="flex h-full min-h-screen bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-56 bg-zinc-950 border-r border-zinc-800 hidden md:flex flex-col">
        <div className="px-5 py-5 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
              <BookOpen className="h-3.5 w-3.5 text-black" />
            </div>
            <span className="font-semibold text-[14px] tracking-tight text-white">SkillBridge</span>
          </div>
          <p className="text-xs text-zinc-600 mt-1 ml-9">Instructor</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {menuItems.map((menuItem) => (
            <button
              key={menuItem.value}
              onClick={() => setActiveTab(menuItem.value)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors
                ${activeTab === menuItem.value
                  ? "bg-zinc-800 text-white font-medium"
                  : "text-zinc-500 hover:text-white hover:bg-zinc-800/50"
                }`}
            >
              <menuItem.icon className="h-4 w-4 flex-shrink-0" />
              {menuItem.label}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-zinc-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-zinc-500 hover:text-white hover:bg-zinc-800/50 transition-colors"
          >
            <LogOut className="h-4 w-4 flex-shrink-0" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto bg-zinc-950">
        <div className="bg-zinc-950 border-b border-zinc-800 px-8 py-4 sticky top-0 z-10">
          <h1 className="text-[15px] font-semibold text-white">
            {menuItems.find((m) => m.value === activeTab)?.label}
          </h1>
        </div>

        <div className="px-8 py-8 max-w-6xl">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {menuItems.map((menuItem) => (
              <TabsContent key={menuItem.value} value={menuItem.value}>
                {menuItem.component}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>
    </div>
  );
}

export default InstructorDashboardpage;