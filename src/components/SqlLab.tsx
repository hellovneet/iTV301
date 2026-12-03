"use client";

import { useEffect, useState } from "react";

type ResultSet = { columns: string[]; values: unknown[][] };
type SqlDatabase = import("sql.js").Database;

const starter = `SELECT s.name, c.title, e.grade
FROM Student AS s
JOIN Enrollment AS e ON e.student_id = s.id
JOIN Course AS c ON c.id = e.course_id
ORDER BY s.name;`;

const schema = [
  { name: "Student", fields: "id · name · city · score" },
  { name: "Course", fields: "id · title · credits" },
  { name: "Enrollment", fields: "student_id · course_id · grade" },
];

const missions = [
  { id: "filter", title: "Filter a city", goal: "Show only the students from Delhi.", query: "SELECT name, score FROM Student WHERE city = 'Delhi';", check: (q: string) => /select/i.test(q) && /from\s+student/i.test(q) && /where/i.test(q) && /delhi/i.test(q) },
  { id: "join", title: "Connect related tables", goal: "Show each student, their course and their grade.", query: starter, check: (q: string) => /join\s+enrollment/i.test(q) && /join\s+course/i.test(q) && /student/i.test(q) },
  { id: "group", title: "Summarize categories", goal: "Count how many students live in each city.", query: "SELECT city, COUNT(*) AS student_count FROM Student GROUP BY city ORDER BY city;", check: (q: string) => /count\s*\(/i.test(q) && /group\s+by\s+city/i.test(q) },
];

export default function SqlLab() {
  const [sql, setSql] = useState(starter);
  const [results, setResults] = useState<ResultSet[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [db, setDb] = useState<SqlDatabase | null>(null);
  const [ready, setReady] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);
  const [duration, setDuration] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    let activeDatabase: SqlDatabase | null = null;
    (async () => {
      try {
        const init = (await import("sql.js")).default;
        const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
        const compressed = await fetch(`${basePath}/sql-wasm.wasm.gz`).then((response) => {
          if (!response.ok) throw new Error("Could not load the SQL engine asset.");
          return response.arrayBuffer();
        });
        const wasmBinary = await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
        const SQL = await init({ wasmBinary });
        const database = new SQL.Database();
        activeDatabase = database;
        database.run(`
          CREATE TABLE Student (id INTEGER PRIMARY KEY, name TEXT, city TEXT, score INTEGER);
          CREATE TABLE Course (id INTEGER PRIMARY KEY, title TEXT, credits INTEGER);
          CREATE TABLE Enrollment (student_id INTEGER, course_id INTEGER, grade TEXT,
            PRIMARY KEY(student_id, course_id),
            FOREIGN KEY(student_id) REFERENCES Student(id),
            FOREIGN KEY(course_id) REFERENCES Course(id));
          INSERT INTO Student VALUES (1,'Asha','Delhi',84),(2,'Kabir','Agra',76),(3,'Meera','Delhi',92),(4,'Rohan','Jaipur',68),(5,'Zoya','Agra',88);
          INSERT INTO Course VALUES (1,'Database Systems',4),(2,'Data Visualization',3),(3,'R Programming',3);
          INSERT INTO Enrollment VALUES (1,1,'A'),(1,2,'A'),(2,1,'B'),(3,2,'A'),(3,3,'A'),(4,1,'C'),(5,3,'A');
        `);
        if (alive) { setDb(database); setReady(true); }
        else { database.close(); activeDatabase = null; }
      } catch (cause) {
        if (alive) setError(`Could not load the in-browser SQLite engine: ${cause instanceof Error ? cause.message : "unknown error"}`);
      }
    })();
    return () => { alive = false; activeDatabase?.close(); };
  }, []);

  function run() {
    if (!db) return;
    setError(""); setNotice("");
    const started = performance.now();
    try {
      const response = db.exec(sql);
      setResults(response.map((result) => ({ columns: result.columns, values: result.values })));
      setDuration(Math.round(performance.now() - started));
      if (response.length === 0) setNotice("Statement ran successfully. This command changed or created data but did not return a result table.");
      const newlySolved = missions.filter((mission) => mission.check(sql) && !completed.includes(mission.id));
      if (newlySolved.length) setCompleted((current) => [...current, ...newlySolved.map((mission) => mission.id)]);
    } catch (cause) {
      setResults([]); setDuration(null);
      setError(cause instanceof Error ? cause.message : "SQLite could not read that query. Check the spelling and punctuation.");
    }
  }

  function resetDatabase() {
    window.location.reload();
  }

  return <>
    <div className="eyebrow">UNIT 3 · SQL SIMULATOR</div>
    <h1 className="title">SQL practice lab</h1>
    <p className="subtitle">Practise SQL on a small school database. Run real SQLite queries locally in your browser, inspect each table, and complete short practice tasks. No account or server database is needed.</p>

    <div className="sql-lab-banner card">
      <div><span className="tag">{ready ? "ENGINE READY" : "STARTING ENGINE"}</span><h2>Small database. Real queries.</h2><p>Changes stay in this browser session. Reset any time to restore the sample data.</p></div>
      <div className="sql-score"><strong>{completed.length}<span> / {missions.length}</span></strong><small>missions solved</small><div className="progress-track"><span style={{ width: `${(completed.length / missions.length) * 100}%` }}/></div></div>
    </div>

    <div className="section-head"><div><h2>Explore the schema</h2><p>Follow the key fields to see how the tables connect.</p></div><button className="button small" onClick={resetDatabase}>Reset sample data</button></div>
    <div className="schema-grid">{schema.map((table, index) => <div className="schema-table" key={table.name}><div className="schema-table-name">▤ {table.name}</div><div className="schema-fields">{table.fields}</div>{index < 2 && <span className="schema-key">{index === 0 ? "id ↔ student_id" : "id ↔ course_id"}</span>}</div>)}</div>

    <div className="section-head"><div><h2>Choose a mission</h2><p>Load a starter query, read the goal, then edit and run it yourself.</p></div></div>
    <div className="mission-grid">{missions.map((mission, index) => <button key={mission.id} className={`mission-card ${completed.includes(mission.id) ? "mission-done" : ""}`} onClick={() => { setSql(mission.query); setError(""); setNotice(""); }}><span className="mission-count">{completed.includes(mission.id) ? "✓" : `0${index + 1}`}</span><span><strong>{mission.title}</strong><small>{mission.goal}</small></span><span className="mission-load">Load ↗</span></button>)}</div>

    <div className="section-head"><div><h2>Query workbench</h2><p>Try SELECT, WHERE, ORDER BY, GROUP BY, JOIN, INSERT or UPDATE.</p></div><button className="button primary" disabled={!ready} onClick={run}>{ready ? "▶ Run query" : "Loading SQLite…"}</button></div>
    <textarea className="sql-editor sql-workbench" aria-label="SQL query editor" value={sql} onChange={(event) => setSql(event.target.value)} spellCheck={false}/>
    {error && <div className="notice sql-error" role="alert"><strong>Query needs a fix</strong><br/>{error}</div>}
    {notice && <div className="notice sql-success" role="status">✓ {notice}</div>}
    {results.length > 0 && <div className="sql-result-stack">{results.map((result, index) => <div className="card sql-result" key={`${index}-${result.columns.join("-")}`}><div className="result-heading"><div><strong>Result {results.length > 1 ? index + 1 : ""}</strong><small>{result.values.length} row{result.values.length === 1 ? "" : "s"}</small></div>{index === 0 && duration !== null && <span className="tag">{duration} ms · SQLite</span>}</div><div className="table-scroll"><table className="result-table"><thead><tr>{result.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{result.values.map((row, rowIndex) => <tr key={rowIndex}>{row.map((value, columnIndex) => <td key={columnIndex}>{value === null ? <span className="null-value">NULL</span> : String(value)}</td>)}</tr>)}</tbody></table></div></div>)}</div>}

    <div className="section-head"><div><h2>Peek at the tables</h2><p>Get a quick sample before writing a query.</p></div></div>
    <div className="table-peek-grid">{schema.map((table) => <button key={table.name} className="table-peek" onClick={() => { setSql(`SELECT * FROM ${table.name} LIMIT 10;`); setError(""); setNotice(""); }}><span>▤</span><strong>{table.name}</strong><small>{table.fields}</small><i>Open in editor</i></button>)}</div>
    <p className="sql-lab-footnote">The simulator runs SQLite with a small fictional dataset. Browser refresh restores the starter tables; no queries are sent to a server.</p>
  </>;
}

