import { createContext, useState } from "react";
import axiosInstance from "../../api/axiosInstance"; // adjust path if needed

export const StudentContext = createContext(null);

export default function StudentProvider({ children }) {
  const [studentViewCoursesList, setStudentViewCoursesList] = useState([]);
  const [loadingState, setLoadingState] = useState(true);
  const [studentViewCourseDetails, setStudentViewCourseDetails] = useState(null);
  const [currentCourseDetailsId, setCurrentCourseDetailsId] = useState(null);
  const [studentBoughtCoursesList, setStudentBoughtCoursesList] = useState([]);
  const [studentCurrentCourseProgress, setStudentCurrentCourseProgress] =
    useState({});

  // 🔴 ADD THIS FUNCTION
  const getStudentBoughtCourses = async (studentId) => {
    try {
      const res = await axiosInstance.get(
        `/student/courses-bought/${studentId}`
      );

      console.log("API RESPONSE:", res.data);

      // ❗ CRITICAL FIX
      setStudentBoughtCoursesList(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <StudentContext.Provider
      value={{
        studentViewCoursesList,
        setStudentViewCoursesList,
        loadingState,
        setLoadingState,
        studentViewCourseDetails,
        setStudentViewCourseDetails,
        currentCourseDetailsId,
        setCurrentCourseDetailsId,
        studentBoughtCoursesList,
        setStudentBoughtCoursesList,
        studentCurrentCourseProgress,
        setStudentCurrentCourseProgress,

        // 🔴 expose function
        getStudentBoughtCourses,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}