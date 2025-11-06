export default function Header({ isAdmin, toggleView }) {
  return (
    <header className="header">
      <h1>Course Selection System</h1>
      <button className="btn-secondary" onClick={toggleView}>
        {isAdmin ? "Switch to Student View" : "Switch to Admin View"}
      </button>
    </header>
  );
}
