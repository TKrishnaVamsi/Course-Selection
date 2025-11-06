import { useCourses } from "../context/CourseContext";

export default function StudentView() {
  const { courses, registrations, registerCourse, deregisterCourse } = useCourses();

  return (
    <div className="container">
      <div className="card">
        <h2>Available Courses</h2>
        <ul>
          {courses.map((c) => (
            <li key={c.code} className="list-item">
              {c.code} - {c.name} ({c.teacher}) [{c.day}, {c.time}]
              <button
                className={`btn-primary ${registrations.includes(c.code) ? "disabled" : ""}`}
                onClick={() => registerCourse(c.code)}
                disabled={registrations.includes(c.code)}
              >
                {registrations.includes(c.code) ? "Registered" : "Register"}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>My Registrations</h2>
        <ul>
          {registrations.map((code) => {
            const course = courses.find((c) => c.code === code);
            if (!course) return null;
            return (
              <li key={code} className="list-item registered">
                {course.code} - {course.name} ({course.teacher})
                <button className="btn-danger" onClick={() => deregisterCourse(code)}>
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
