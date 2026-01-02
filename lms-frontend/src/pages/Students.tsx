import { useState } from "react";

type Student = {
  name: string;
  isNew: boolean;
};

function Students() {
  const [students, setStudents] = useState<Student[]>([
    { name: "Alice", isNew: false },
    { name: "Bob", isNew: false },
  ]);

  const [name, setName] = useState("");

  const addStudent = () => {
    if (name.trim() === "") return;

    setStudents([
      ...students,
      { name, isNew: true },
    ]);

    setName("");
  };

  return (
    <div className="card">
      {/* Header */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Students</h2>
        <p style={{ color: "#6b7280" }}>
          Manage student records
        </p>
      </div>

      {/* Add Student Form */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="primary-btn" onClick={addStudent}>
          + Add
        </button>
      </div>

      {/* Student List */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f3f4f6" }}>
            <th style={thStyle}>#</th>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={tdStyle}>{index + 1}</td>
              <td style={tdStyle}>{student.name}</td>
              <td style={tdStyle}>
                {student.isNew ? (
                  <span className="badge-green">New</span>
                ) : (
                  <span className="badge-gray">Active</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <p style={{ marginTop: "15px", color: "#374151" }}>
        Total Students: <strong>{students.length}</strong>
      </p>
    </div>
  );
}

/* Table styles */
const thStyle = {
  textAlign: "left" as const,
  padding: "10px",
  fontSize: "14px",
};

const tdStyle = {
  padding: "10px",
  fontSize: "14px",
};

export default Students;


