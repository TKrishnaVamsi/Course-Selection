import { createContext, useContext, useState, useEffect } from "react";

const CourseContext = createContext();

export function CourseProvider({ children }) {
  const [courses, setCourses] = useState(() => JSON.parse(localStorage.getItem("courses")) || []);
  const [registrations, setRegistrations] = useState(() => JSON.parse(localStorage.getItem("registrations")) || []);

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
    localStorage.setItem("registrations", JSON.stringify(registrations));
  }, [courses, registrations]);

  const addCourse = (course) => setCourses((prev) => [...prev, course]);
  const removeCourse = (code) => {
    setCourses((prev) => prev.filter((c) => c.code !== code));
    setRegistrations((prev) => prev.filter((r) => r !== code));
  };

  const registerCourse = (code) => {
    if (!registrations.includes(code)) setRegistrations((prev) => [...prev, code]);
  };

  const deregisterCourse = (code) => {
    setRegistrations((prev) => prev.filter((c) => c !== code));
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        registrations,
        addCourse,
        removeCourse,
        registerCourse,
        deregisterCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export const useCourses = () => useContext(CourseContext);
