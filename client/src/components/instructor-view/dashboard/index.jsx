import { DollarSign, Users, BookOpen, TrendingUp, Plus, ArrowRight, Clock } from "lucide-react";
import {
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";

function InstructorDashboard({ listOfCourses }) {
  const navigate = useNavigate();

  function calculateStats() {
    return listOfCourses.reduce(
      (acc, course) => {
        const studentCount = course.students.length;
        acc.totalStudents += studentCount;
        acc.totalProfit += course.pricing * studentCount;
        acc.totalCourses += 1;
        course.students.forEach((student) => {
          acc.studentList.push({
            courseTitle: course.title,
            studentName: student.studentName,
            studentEmail: student.studentEmail,
          });
        });
        return acc;
      },
      { totalStudents: 0, totalProfit: 0, totalCourses: 0, studentList: [] }
    );
  }

  const { totalStudents, totalProfit, totalCourses, studentList } = calculateStats();
  const avgRevenue = totalCourses > 0 ? (totalProfit / totalCourses).toFixed(0) : 0;

  const stats = [
    {
      icon: Users,
      label: "Total Students",
      value: totalStudents,
      sub: totalStudents === 0 ? "No enrollments yet" : `across ${totalCourses} course${totalCourses !== 1 ? "s" : ""}`,
    },
    {
      icon: DollarSign,
      label: "Total Revenue",
      value: `$${totalProfit.toLocaleString()}`,
      sub: totalProfit === 0 ? "No earnings yet" : `avg $${avgRevenue} per course`,
    },
    {
      icon: BookOpen,
      label: "Total Courses",
      value: totalCourses,
      sub: totalCourses === 0 ? "Create your first course" : `${totalCourses} published`,
    },
    {
      icon: TrendingUp,
      label: "Avg. Revenue / Course",
      value: `$${avgRevenue}`,
      sub: "based on current data",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Welcome banner — only shown when no courses exist */}
      {totalCourses === 0 && (
        <div className="border border-dashed border-zinc-700 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900/50">
          <div>
            <p className="text-sm font-semibold text-white mb-1">Welcome to SkillBridge 👋</p>
            <p className="text-sm text-zinc-500">You haven't created any courses yet. Start sharing your knowledge.</p>
          </div>
          <button
            onClick={() => navigate("/instructor/create-new-course")}
            className="inline-flex items-center gap-2 bg-white text-zinc-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-100 transition-colors flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            Create first course
          </button>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="border border-zinc-800 rounded-xl p-5 bg-zinc-900 hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">{item.label}</span>
              <div className="w-7 h-7 rounded-lg bg-zinc-800 flex items-center justify-center">
                <item.icon className="h-3.5 w-3.5 text-zinc-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-white mb-1">{item.value}</p>
            <p className="text-xs text-zinc-600">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Quick actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              label: "Create new course",
              desc: "Add a new course to your catalog",
              action: () => navigate("/instructor/create-new-course"),
              icon: Plus,
            },
            {
              label: "Manage courses",
              desc: "Edit, publish or review your courses",
              action: () => navigate("/instructor"),
              icon: BookOpen,
            },
            {
              label: "View all students",
              desc: "See who's enrolled in your courses",
              action: () => {},
              icon: Users,
            },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="group flex items-center justify-between p-4 border border-zinc-800 rounded-xl bg-zinc-900 hover:border-zinc-600 hover:bg-zinc-800 transition-all text-left"
            >
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center transition-colors mt-0.5">
                  <item.icon className="w-3.5 h-3.5 text-zinc-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{item.label}</p>
                  <p className="text-xs text-zinc-600 mt-0.5">{item.desc}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-400 transition-colors flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Students table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Enrolled students</h3>
          {studentList.length > 0 && (
            <span className="text-xs text-zinc-600">{studentList.length} total</span>
          )}
        </div>
        <div className="border border-zinc-800 rounded-xl bg-zinc-900 overflow-hidden">
          {studentList.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-800 hover:bg-transparent">
                    <TableHead className="text-zinc-500 font-medium text-xs uppercase tracking-wide">Course</TableHead>
                    <TableHead className="text-zinc-500 font-medium text-xs uppercase tracking-wide">Student</TableHead>
                    <TableHead className="text-zinc-500 font-medium text-xs uppercase tracking-wide">Email</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentList.map((item, index) => (
                    <TableRow key={index} className="border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                      <TableCell className="text-white font-medium text-sm">{item.courseTitle}</TableCell>
                      <TableCell className="text-zinc-400 text-sm">{item.studentName}</TableCell>
                      <TableCell className="text-zinc-400 text-sm">{item.studentEmail}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
              <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 text-zinc-600" />
              </div>
              <p className="text-sm font-medium text-zinc-400 mb-1">No enrollments yet</p>
              <p className="text-xs text-zinc-600 mb-5 max-w-xs">
                Once students enroll in your courses, they'll appear here. Publish a course to get started.
              </p>
              <button
                onClick={() => navigate("/instructor/create-new-course")}
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 border border-zinc-700 hover:border-zinc-500 hover:text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Create a course
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export default InstructorDashboard;