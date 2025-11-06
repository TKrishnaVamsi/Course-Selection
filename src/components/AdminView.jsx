import { useState } from "react";
import { useCourses } from "../context/CourseContext";

export default function AdminView() {
  const { courses, addCourse, removeCourse } = useCourses();
  const [form, setForm] = useState({
    code: "",
    name: "",
    teacher: "",
    day: "",
    time: "",
  });

  const handleAdd = () => {
    if (!form.code || !form.name || !form.teacher || !form.day || !form.time) {
      return alert("Please fill in all fields!");
    }
    addCourse(form);
    setForm({ code: "", name: "", teacher: "", day: "", time: "" });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add Course</h2>
        <input
          placeholder="Course Code (e.g., CS101)"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <input
          placeholder="Course Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Instructor Name"
          value={form.teacher}
          onChange={(e) => setForm({ ...form, teacher: e.target.value })}
        />
        <select
          value={form.day}
          onChange={(e) => setForm({ ...form, day: e.target.value })}
        >
          <option value="">Select Day</option>
          <option>Monday</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
        </select>
        <select
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        >
          <option value="">Select Time</option>
          <option>8:00 - 9:00</option>
          <option>9:00 - 10:00</option>
          <option>10:00 - 11:00</option>
          <option>11:00 - 12:00</option>
          <option>1:00 - 2:00</option>
          <option>2:00 - 3:00</option>
          <option>3:00 - 4:00</option>
        </select>
        <button className="btn-primary" onClick={handleAdd}>
          Add Course
        </button>
      </div>

      <div className="card">
        <h2>All Courses</h2>
        <ul>
          {courses.map((c) => (
            <li key={c.code} className="list-item">
              {c.code} - {c.name} ({c.teacher}) [{c.day}, {c.time}]
              <button className="btn-danger" onClick={() => removeCourse(c.code)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
