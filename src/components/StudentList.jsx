import StudentItem from "./StudentItem";

export default function StudentList({ students, onDelete }) {
  if (students.length === 0) {
    return <p className="no-data">No students to display.</p>;
  }

  return (
    <ul className="student-list">
      {students.map((s) => (
        <StudentItem key={s.id} student={s} onDelete={onDelete} />
      ))}
    </ul>
  );
}
