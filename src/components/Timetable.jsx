import { useCourses } from "../context/CourseContext";

export default function Timetable() {
  const { courses } = useCourses();
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const times = [
    "8:00 - 9:00",
    "9:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "1:00 - 2:00",
    "2:00 - 3:00",
    "3:00 - 4:00",
  ];

  const getCourseAt = (day, time) => courses.find((c) => c.day === day && c.time === time);

  return (
    <div className="container">
      <div className="card">
        <h2>Weekly Timetable</h2>
        <table className="timetable">
          <thead>
            <tr>
              <th>Time</th>
              {days.map((day) => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map((time) => (
              <tr key={time}>
                <td className="time">{time}</td>
                {days.map((day) => {
                  const course = getCourseAt(day, time);
                  return (
                    <td key={day + time} className="cell">
                      {course ? (
                        <div className="course-box">
                          <strong>{course.code}</strong>
                          <br />
                          <span>{course.teacher}</span>
                        </div>
                      ) : (
                        "-"
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
