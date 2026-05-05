import { BookOpen, LayoutDashboard, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useContext } from "react";
import { AuthContext } from "@/context/auth-context";

function StudentViewCommonHeader() {
  const navigate = useNavigate();
  const { resetCredentials } = useContext(AuthContext);

  function handleLogout() {
    resetCredentials();
    sessionStorage.clear();
  }

  return (
    <header style={{backgroundColor: '#09090b'}} className="flex items-center justify-between px-6 py-3 border-b border-zinc-800 sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link to="/home" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
            <BookOpen className="h-3.5 w-3.5 text-black" />
          </div>
          <span className="font-semibold text-[15px] tracking-tight text-white">
            SkillBridge
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          <Button
            variant="ghost"
            onClick={() => {
              location.pathname.includes("/courses") ? null : navigate("/courses");
            }}
            className="text-[14px] text-zinc-400 hover:text-white hover:bg-zinc-800 font-normal px-3"
          >
            Explore Courses
          </Button>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          onClick={() => navigate("/student-courses")}
          className="flex items-center gap-2 text-[14px] text-zinc-400 hover:text-white hover:bg-zinc-800 font-normal px-3"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span className="hidden md:inline">My Learning</span>
        </Button>
        <Button
          onClick={handleLogout}
          className="flex items-center gap-2 text-[14px] font-normal px-3 bg-zinc-800 hover:bg-zinc-700 text-white border-0"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden md:inline">Sign out</span>
        </Button>
      </div>
    </header>
  );
}

export default StudentViewCommonHeader;