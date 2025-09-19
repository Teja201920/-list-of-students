import React from "react";

function App() {
  // Updated list of students
  const students = [
    { id: 1, name: "Tejaswarrao" },
    { id: 2, name: "Prasanna" },
    { id: 3, name: "Sai Teja" },
    { id: 4, name: "Abhishek" },
    { id: 5, name: "Dhilli Rao" }
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student List</h1>
      
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li 
            key={student.id} 
            style={{ margin: "8px", fontSize: "18px", color: "blue" }}
          >
            {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
