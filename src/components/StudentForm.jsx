import { useState } from "react";

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    const numGrade = Number(grade);
    if (isNaN(numGrade) || numGrade < 0 || numGrade > 100) {
      setError("Grade must be between 0 and 100.");
      return;
    }

    setError("");
    onAdd({ id: Date.now(), name: name.trim(), grade: numGrade });
    setName("");
    setGrade("");
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input"
        type="number"
        placeholder="Grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button className="btn" type="submit">
        Add
      </button>
      {error && <span className="form-error">{error}</span>}
    </form>
  );
}
