import { useState } from "react";
import { CourseProvider } from "./context/CourseContext";
import Header from "./components/Header";
import AdminView from "./components/AdminView";
import StudentView from "./components/StudentView";
import Timetable from "./components/Timetable";
import "./index.css";

function App() {
  const [isAdmin, setIsAdmin] = useState(true);
  const [showTimetable, setShowTimetable] = useState(false);

  return (
    <CourseProvider>
      <div className="app-container">
        <Header isAdmin={isAdmin} toggleView={() => setIsAdmin(!isAdmin)} />

        <div className="toggle-area">
          <button
            className="btn-primary"
            onClick={() => setShowTimetable(!showTimetable)}
          >
            {showTimetable ? "Hide Timetable" : "Show Timetable"}
          </button>
        </div>

        {showTimetable ? (
          <Timetable />
        ) : isAdmin ? (
          <AdminView />
        ) : (
          <StudentView />
        )}
      </div>
    </CourseProvider>
  );
}

export default App;
