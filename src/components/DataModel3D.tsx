"use client";

import { useState } from "react";

const tables = [
  { name: "Student", x: "4%", y: "14%", color: "student", key: "student_id", fields: ["name", "email"] },
  { name: "Enrollment", x: "37%", y: "48%", color: "enrollment", key: "enrollment_id", fields: ["student_id", "course_id", "grade"] },
  { name: "Course", x: "68%", y: "14%", color: "course", key: "course_id", fields: ["title", "credits"] },
];

export function DataModel3D() {
  const [rotation, setRotation] = useState({ x: -10, y: 18 });

  function rotate(x: number, y: number) {
    setRotation((current) => ({
      x: Math.max(-25, Math.min(25, current.x + x)),
      y: Math.max(-35, Math.min(35, current.y + y)),
    }));
  }

  return (
    <section className="hero-visual model-showcase" aria-labelledby="model-heading">
      <div className="model-heading-row">
        <div>
          <div className="visual-label">A database you can explore</div>
          <h2 id="model-heading">See how tables connect</h2>
        </div>
        <div className="model-controls" aria-label="3D model controls">
          <button type="button" aria-label="Tilt model up" onClick={() => rotate(-7, 0)}>↑</button>
          <button type="button" aria-label="Rotate model left" onClick={() => rotate(0, -9)}>←</button>
          <button type="button" aria-label="Reset model view" onClick={() => setRotation({ x: -10, y: 18 })}>Reset</button>
          <button type="button" aria-label="Rotate model right" onClick={() => rotate(0, 9)}>→</button>
          <button type="button" aria-label="Tilt model down" onClick={() => rotate(7, 0)}>↓</button>
        </div>
      </div>
      <div className="model-stage" aria-label="Interactive student, enrollment and course database model">
        <div className="model-world" style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}>
          <svg className="model-links" viewBox="0 0 700 320" aria-hidden="true">
            <path d="M120 108 C208 112 238 220 350 220" />
            <path d="M580 108 C492 112 462 220 350 220" />
            <circle cx="120" cy="108" r="4" /><circle cx="350" cy="220" r="5" /><circle cx="580" cy="108" r="4" />
          </svg>
          {tables.map((table) => (
            <article className={`model-table ${table.color}`} key={table.name} style={{ left: table.x, top: table.y }}>
              <div className="model-table-top"><span className="model-table-icon">▤</span><b>{table.name}</b><span className="model-row-count">TABLE</span></div>
              <div className="model-field primary-key"><span>◆</span>{table.key}<small>PK</small></div>
              {table.fields.map((field) => (
                <div className={`model-field ${field.endsWith("_id") && table.name === "Enrollment" ? "foreign-key" : ""}`} key={field}>
                  <span>{field.endsWith("_id") && table.name === "Enrollment" ? "↗" : "·"}</span>{field}
                  {field.endsWith("_id") && table.name === "Enrollment" && <small>FK</small>}
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
      <div className="model-caption"><span><i className="model-legend-dot"/> One student can take many courses</span><span>Use the arrows to explore the model</span></div>
    </section>
  );
}

