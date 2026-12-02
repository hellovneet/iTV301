"use client";

import { useEffect, useMemo, useState } from "react";

type Entity = { id: string; name: string; attrs: string[]; x: number; y: number };
type Relationship = { id: string; from: string; to: string; name: string; cardinality: "1:1" | "1:N" | "M:N" };
type Diagram = { entities: Entity[]; relationships: Relationship[] };

const examples: Record<string, Diagram> = {
  "Course registration": {
    entities: [
      { id: "student", name: "Student", attrs: ["student_id · PK", "name", "email"], x: 54, y: 80 },
      { id: "enrollment", name: "Enrollment", attrs: ["student_id · FK", "course_id · FK", "grade"], x: 378, y: 270 },
      { id: "course", name: "Course", attrs: ["course_id · PK", "title", "credits"], x: 708, y: 80 },
    ],
    relationships: [
      { id: "r1", from: "student", to: "enrollment", name: "has", cardinality: "1:N" },
      { id: "r2", from: "course", to: "enrollment", name: "contains", cardinality: "1:N" },
    ],
  },
  Library: {
    entities: [
      { id: "member", name: "Member", attrs: ["member_id · PK", "name", "email"], x: 54, y: 80 },
      { id: "loan", name: "Loan", attrs: ["loan_id · PK", "member_id · FK", "book_id · FK"], x: 378, y: 270 },
      { id: "book", name: "Book", attrs: ["book_id · PK", "title", "author"], x: 708, y: 80 },
    ],
    relationships: [
      { id: "r1", from: "member", to: "loan", name: "borrows", cardinality: "1:N" },
      { id: "r2", from: "book", to: "loan", name: "appears in", cardinality: "1:N" },
    ],
  },
  Clinic: {
    entities: [
      { id: "patient", name: "Patient", attrs: ["patient_id · PK", "name", "phone"], x: 54, y: 80 },
      { id: "appointment", name: "Appointment", attrs: ["appointment_id · PK", "patient_id · FK", "doctor_id · FK"], x: 378, y: 270 },
      { id: "doctor", name: "Doctor", attrs: ["doctor_id · PK", "name", "specialty"], x: 708, y: 80 },
    ],
    relationships: [
      { id: "r1", from: "patient", to: "appointment", name: "books", cardinality: "1:N" },
      { id: "r2", from: "doctor", to: "appointment", name: "attends", cardinality: "1:N" },
    ],
  },
};

const fresh = (): Diagram => structuredClone(examples["Course registration"]);
const heightOf = (entity: Entity) => 64 + entity.attrs.length * 25;
const idFor = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Math.random().toString(36).slice(2, 7);

export default function ErDiagramLab() {
  const [diagram, setDiagram] = useState<Diagram>(fresh);
  const [loaded, setLoaded] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<string | null>(null);
  const [selectedRelation, setSelectedRelation] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [newEntityName, setNewEntityName] = useState("");
  const [newEntityAttrs, setNewEntityAttrs] = useState("id (PK), name");
  const [from, setFrom] = useState("student");
  const [to, setTo] = useState("course");
  const [relationName, setRelationName] = useState("relates to");
  const [cardinality, setCardinality] = useState<Relationship["cardinality"]>("1:N");
  const [draftName, setDraftName] = useState("");
  const [draftAttrs, setDraftAttrs] = useState("");
  const [message, setMessage] = useState("");

  const entity = diagram.entities.find((item) => item.id === selectedEntity) ?? null;
  const relation = diagram.relationships.find((item) => item.id === selectedRelation) ?? null;
  const pkCount = useMemo(() => diagram.entities.reduce((sum, item) => sum + item.attrs.filter((attr) => /PK/i.test(attr)).length, 0), [diagram]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("neon-er-diagram-v1");
      if (saved) {
        const parsed = JSON.parse(saved) as Diagram;
        if (Array.isArray(parsed.entities) && Array.isArray(parsed.relationships)) setDiagram(parsed);
      }
    } catch { setMessage("Saved diagram could not be read; the sample was restored."); }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const saveTimer = window.setTimeout(() => localStorage.setItem("neon-er-diagram-v1", JSON.stringify(diagram)), 250);
    return () => window.clearTimeout(saveTimer);
  }, [diagram, loaded]);

  useEffect(() => {
    if (entity) {
      setDraftName(entity.name);
      setDraftAttrs(entity.attrs.join(", "));
      setSelectedRelation(null);
    }
  }, [selectedEntity]);

  function addEntity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newEntityName.trim();
    if (!name) { setMessage("Enter an entity name first."); return; }
    const attrs = newEntityAttrs.split(",").map((value) => value.trim()).filter(Boolean);
    const item: Entity = { id: idFor(name), name, attrs: attrs.length ? attrs : ["id · PK"], x: 100 + (diagram.entities.length % 3) * 275, y: 70 + (diagram.entities.length % 2) * 190 };
    setDiagram((current) => ({ ...current, entities: [...current.entities, item] }));
    setSelectedEntity(item.id); setSelectedRelation(null); setNewEntityName(""); setMessage(name + " added. Drag it into place on the diagram.");
  }

  function addRelationship(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!from || !to || from === to) { setMessage("Choose two different entities for a relationship."); return; }
    if (diagram.relationships.some((item) => item.from === from && item.to === to && item.name.toLowerCase() === relationName.trim().toLowerCase())) { setMessage("That relationship already exists."); return; }
    const item: Relationship = { id: idFor("relationship"), from, to, name: relationName.trim() || "relates to", cardinality };
    setDiagram((current) => ({ ...current, relationships: [...current.relationships, item] }));
    setSelectedRelation(item.id); setSelectedEntity(null); setMessage("Relationship added to your diagram.");
  }

  function saveEntity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!entity) return;
    const attrs = draftAttrs.split(",").map((value) => value.trim()).filter(Boolean);
    setDiagram((current) => ({ ...current, entities: current.entities.map((item) => item.id === entity.id ? { ...item, name: draftName.trim() || item.name, attrs } : item) }));
    setMessage("Entity changes saved automatically.");
  }

  function saveRelation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!relation) return;
    if (!from || !to || from === to) { setMessage("A relationship must connect two different entities."); return; }
    setDiagram((current) => ({ ...current, relationships: current.relationships.map((item) => item.id === relation.id ? { ...item, from, to, name: relationName.trim() || item.name, cardinality } : item) }));
    setMessage("Relationship updated.");
  }

  function onCanvasMove(event: React.PointerEvent<SVGSVGElement>) {
    if (!dragging) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(770, ((event.clientX - rect.left) / rect.width) * 960 - 95));
    const y = Math.max(8, Math.min(405, ((event.clientY - rect.top) / rect.height) * 520 - 35));
    setDiagram((current) => ({ ...current, entities: current.entities.map((item) => item.id === dragging ? { ...item, x, y } : item) }));
  }

  function loadExample(name: string) {
    const next = structuredClone(examples[name]);
    setDiagram(next); setSelectedEntity(null); setSelectedRelation(null);
    setFrom(next.entities[0]?.id ?? ""); setTo(next.entities[1]?.id ?? ""); setMessage(name + " example loaded. You can edit every item.");
  }

  function removeEntity(id: string) {
    const remaining = diagram.entities.filter((item) => item.id !== id);
    setDiagram((current) => ({ entities: current.entities.filter((item) => item.id !== id), relationships: current.relationships.filter((item) => item.from !== id && item.to !== id) }));
    setFrom(remaining[0]?.id ?? ""); setTo(remaining[1]?.id ?? "");
    setSelectedEntity(null); setMessage("Entity and its connected relationships removed.");
  }

  const nodes = new Map(diagram.entities.map((item) => [item.id, item]));
  return <>
    <div className="eyebrow">UNIT 1 · ER MODEL DESIGNER</div>
    <h1 className="title">ER diagram practice</h1>
    <p className="subtitle">Build a database model by hand. Add entities, attributes and relationships, then drag the shapes into place. Your work saves in this browser.</p>
    <div className="er-intro card"><div className="er-intro-icon">◇</div><div><span className="tag">DYNAMIC · MANUAL · EDITABLE</span><h2>Plan the data before the tables.</h2><p>Start from a sample, then change it to fit your own scenario. A rectangle is an entity; the diamond is a relationship. PK marks a primary key, FK a foreign key.</p></div><div className="er-counter"><strong>{diagram.entities.length}</strong><small>entities</small><strong>{diagram.relationships.length}</strong><small>relationships · {pkCount} PK fields</small></div></div>

    <div className="section-head"><div><h2>Start from an example</h2><p>Templates are editable starting points—not locked diagrams.</p></div><button className="button small" onClick={() => { setDiagram(fresh()); setSelectedEntity(null); setSelectedRelation(null); setMessage("Course registration sample restored."); }}>Reset sample</button></div>
    <div className="er-template-row">{Object.keys(examples).map((name) => <button key={name} className="button small" onClick={() => loadExample(name)}>{name === "Course registration" ? "▤ " : name === "Library" ? "▧ " : "✚ "}{name}</button>)}</div>

    <div className="section-head"><div><h2>Diagram canvas</h2><p>Drag an entity to rearrange it. Select any shape to edit or remove it.</p></div><span className="tag">AUTO-SAVED ON THIS DEVICE</span></div>
    <div className="er-builder-layout">
      <section className="er-canvas-panel card"><div className="er-canvas-toolbar"><span><i/> Entity</span><span><i/> Relationship</span><small>Drag to arrange · select to edit</small></div>
        <div className="er-canvas-scroll"><svg className="er-canvas" viewBox="0 0 960 520" preserveAspectRatio="none" role="img" aria-label="Interactive entity relationship diagram builder" onPointerMove={onCanvasMove} onPointerUp={() => setDragging(null)} onPointerCancel={() => setDragging(null)}>
          <defs><pattern id="er-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" className="er-grid-line"/></pattern></defs>
          <rect width="960" height="520" fill="url(#er-grid)"/>
          {diagram.relationships.map((link) => {
            const a = nodes.get(link.from); const b = nodes.get(link.to);
            if (!a || !b) return null;
            const ax = a.x + 95; const ay = a.y + heightOf(a) / 2;
            const bx = b.x + 95; const by = b.y + heightOf(b) / 2;
            const mx = (ax + bx) / 2; const my = (ay + by) / 2;
            const [leftCard, rightCard] = link.cardinality.split(":");
            const active = selectedRelation === link.id;
            return <g key={link.id} className={active ? "er-relation er-relation-selected" : "er-relation"} onClick={() => { setSelectedRelation(link.id); setSelectedEntity(null); setRelationName(link.name); setCardinality(link.cardinality); setFrom(link.from); setTo(link.to); }}>
              <line x1={ax} y1={ay} x2={mx} y2={my} className="er-connector"/><line x1={mx} y1={my} x2={bx} y2={by} className="er-connector"/>
              <text x={(ax + mx) / 2} y={(ay + my) / 2 - 8} className="er-cardinality">{leftCard}</text><text x={(bx + mx) / 2} y={(by + my) / 2 - 8} className="er-cardinality">{rightCard}</text>
              <polygon points={mx + "," + (my - 39) + " " + (mx + 72) + "," + my + " " + mx + "," + (my + 39) + " " + (mx - 72) + "," + my} className="er-diamond"/>
              <text x={mx} y={my + 4} textAnchor="middle" className="er-relation-label">{link.name.length > 15 ? link.name.slice(0, 14) + "…" : link.name}</text>
              {active && <circle cx={mx + 57} cy={my - 26} r="12" className="er-delete-dot"/>}
            </g>;
          })}
          {diagram.entities.map((item) => {
            const active = selectedEntity === item.id;
            const height = heightOf(item);
            return <g key={item.id} transform={"translate(" + item.x + " " + item.y + ")"} className={active ? "er-entity er-entity-active" : "er-entity"} onPointerDown={(event) => { event.stopPropagation(); setSelectedEntity(item.id); setSelectedRelation(null); setDragging(item.id); event.currentTarget.setPointerCapture(event.pointerId); }} onPointerUp={() => setDragging(null)} onClick={() => { setSelectedEntity(item.id); setSelectedRelation(null); }}>
              <rect width="190" height={height} rx="15" className="er-entity-card"/><path d="M0 48 H190" className="er-entity-divider"/>
              <text x="16" y="31" className="er-entity-title">{item.name.length > 20 ? item.name.slice(0, 19) + "…" : item.name}</text>
              {item.attrs.slice(0, 6).map((attr, index) => <text key={index} x="16" y={73 + index * 24} className={/PK/i.test(attr) ? "er-attribute er-primary-key" : /FK/i.test(attr) ? "er-attribute er-foreign-key" : "er-attribute"}>{/PK/i.test(attr) ? "◆ " : /FK/i.test(attr) ? "↗ " : "· "}{attr}</text>)}
              {item.attrs.length > 6 && <text x="16" y={73 + 6 * 24} className="er-more-attrs">+{item.attrs.length - 6} more fields</text>}
              <text x="173" y="31" textAnchor="end" className="er-drag-handle">⠿</text>
            </g>;
          })}
        </svg></div>
        <div className="er-canvas-help"><span>◇</span> Tip: begin with the nouns in your problem statement, then describe how they relate.</div>
      </section>

      <aside className="er-tools-column">
        <section className="card er-tool-card"><span className="tag">ADD AN ENTITY</span><h2>What data object do you need?</h2><form onSubmit={addEntity}><label>Entity name<input className="field" value={newEntityName} onChange={(event) => setNewEntityName(event.target.value)} placeholder="e.g. Department" maxLength={22}/></label><label>Fields, separated by commas<input className="field" value={newEntityAttrs} onChange={(event) => setNewEntityAttrs(event.target.value)} placeholder="id (PK), name, building"/></label><small>Mark the identifier with PK; use FK for a reference.</small><button className="button primary" type="submit">+ Add to canvas</button></form></section>
        <section className="card er-tool-card"><span className="tag">ADD A RELATIONSHIP</span><h2>Connect two entities</h2><form onSubmit={addRelationship}><label>First entity<select className="field" value={from} onChange={(event) => setFrom(event.target.value)}>{diagram.entities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>Relationship name<input className="field" value={relationName} onChange={(event) => setRelationName(event.target.value)} placeholder="enrolls in"/></label><label>Second entity<select className="field" value={to} onChange={(event) => setTo(event.target.value)}>{diagram.entities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>Cardinality<select className="field" value={cardinality} onChange={(event) => setCardinality(event.target.value as Relationship["cardinality"])}><option value="1:1">One to one · 1:1</option><option value="1:N">One to many · 1:N</option><option value="M:N">Many to many · M:N</option></select></label><button className="button primary" type="submit">◇ Connect entities</button></form></section>

        {entity && <section className="card er-tool-card er-edit-card"><span className="tag">EDIT SELECTED ENTITY</span><h2>{entity.name}</h2><form onSubmit={saveEntity}><label>Name<input className="field" value={draftName} onChange={(event) => setDraftName(event.target.value)}/></label><label>Fields, comma separated<textarea className="field er-attrs-editor" value={draftAttrs} onChange={(event) => setDraftAttrs(event.target.value)}/></label><button className="button primary" type="submit">Save entity</button><button className="button danger-button" type="button" onClick={() => removeEntity(entity.id)}>Delete entity</button></form></section>}
        {relation && <section className="card er-tool-card er-edit-card"><span className="tag">EDIT SELECTED RELATIONSHIP</span><h2>{nodes.get(relation.from)?.name} ↔ {nodes.get(relation.to)?.name}</h2><form onSubmit={saveRelation}><label>First entity<select className="field" value={from} onChange={(event) => setFrom(event.target.value)}>{diagram.entities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>Relationship name<input className="field" value={relationName} onChange={(event) => setRelationName(event.target.value)}/></label><label>Second entity<select className="field" value={to} onChange={(event) => setTo(event.target.value)}>{diagram.entities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>Cardinality<select className="field" value={cardinality} onChange={(event) => setCardinality(event.target.value as Relationship["cardinality"])}><option value="1:1">1:1</option><option value="1:N">1:N</option><option value="M:N">M:N</option></select></label><button className="button primary" type="submit">Save relationship</button><button className="button danger-button" type="button" onClick={() => { setDiagram((current) => ({ ...current, relationships: current.relationships.filter((item) => item.id !== relation.id) })); setSelectedRelation(null); }}>Delete relationship</button></form></section>}
        {message && <div className="notice er-message" role="status">{message}</div>}
      </aside>
    </div>
    <div className="notice" style={{ marginTop: 16 }}><strong>Design check:</strong> Every entity should have a useful identifier. A many-to-many relationship often becomes an associative table—try adding an Enrollment entity and splitting M:N into two 1:N connections.</div>
  </>;
}
