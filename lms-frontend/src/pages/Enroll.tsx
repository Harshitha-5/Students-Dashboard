import { useState } from "react";

function Enroll() {
  const [student, setStudent] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");

  const enrollStudent = () => {
    if (student === "" || course === "") return;

    setMessage(`✅ ${student} enrolled in ${course}`);
    setStudent("");
    setCourse("");
  };

  return (
    <div className="card">
      <h2>Enroll Student</h2>

      <div className="form-group">
        <input
          type="text"
          placeholder="Student Name"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
        />
      </div>

      <div className="form-group">
        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="">Select Course</option>
          <option>HTML</option>
          <option>CSS</option>
          <option>JavaScript</option>
        </select>
      </div>

      <button onClick={enrollStudent}>Enroll</button>

      {message && <p className="success">{message}</p>}
    </div>
  );
}

export default Enroll;
