import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import StudentControls from "./components/StudentControls";
import "./styles.css";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ali", grade: 85 },
    { id: 2, name: "Siti", grade: 45 },
    { id: 3, name: "Rahim", grade: 70 },
  ]);

  const [filter, setFilter] = useState("all"); // all | pass | fail
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("desc"); // desc | asc

  // Add student handler
  const addStudent = (student) => {
    const exists = students.some(
      (s) => s.name.toLowerCase() === student.name.toLowerCase()
    );
    if (exists) {
      alert("Student already exists!");
      return;
    }
    setStudents((prev) => [...prev, student]);
  };

  // Delete student handler
  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  // Derived list: filter + search + sort
  const visibleStudents = students
    .filter((s) => {
      if (filter === "pass") return s.grade >= 60;
      if (filter === "fail") return s.grade < 60;
      return true;
    })
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortOrder === "asc" ? a.grade - b.grade : b.grade - a.grade
    );

  return (
    <div className="app">
      <h1>🎓 Student Dashboard</h1>

      <StudentForm onAdd={addStudent} />

      <StudentControls
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      <StudentList students={visibleStudents} onDelete={deleteStudent} />
    </div>
  );
}
