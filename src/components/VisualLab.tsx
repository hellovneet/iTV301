"use client";

import { useMemo, useState, type CSSProperties } from "react";

type DataPoint = { id: number; name: string; value: number };
type ChartMode = "bar" | "dot" | "line";
const initialData: DataPoint[] = [
  { id: 1, name: "Physics", value: 31 },
  { id: 2, name: "Computer Science", value: 42 },
  { id: 3, name: "Mathematics", value: 27 },
  { id: 4, name: "Chemistry", value: 35 },
  { id: 5, name: "Biology", value: 22 },
];

export default function VisualLab() {
  const [data, setData] = useState(initialData);
  const [chart, setChart] = useState<ChartMode>("bar");
  const [selected, setSelected] = useState<number | null>(null);
  const [rotationX, setRotationX] = useState(24);
  const [rotationY, setRotationY] = useState(-34);
  const [category, setCategory] = useState("");
  const [value, setValue] = useState("30");
  const [message, setMessage] = useState("");

  const max = Math.max(10, Math.ceil(Math.max(...data.map((point) => point.value), 0) / 10) * 10);
  const chartPoints = useMemo(() => data.map((point, index) => ({ ...point, x: 190 + (index * 470) / Math.max(data.length - 1, 1), y: 276 - (point.value / max) * 225 })), [data, max]);
  const cubeStyle = { "--cube-x": `${rotationX}deg`, "--cube-y": `${rotationY}deg` } as CSSProperties;

  function addPoint(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = category.trim(); const amount = Number(value);
    if (!name || !Number.isFinite(amount) || amount < 0) { setMessage("Add a category name and a value of zero or more."); return; }
    if (data.some((point) => point.name.toLowerCase() === name.toLowerCase())) { setMessage("That category is already in the sample. Choose a different name."); return; }
    setData((current) => [...current, { id: Math.max(0, ...current.map((point) => point.id)) + 1, name, value: amount }]);
    setCategory(""); setMessage(`${name} added to the chart.`);
  }

  function updatePoint(id: number, key: "name" | "value", nextValue: string) {
    setData((current) => current.map((point) => point.id !== id ? point : key === "name" ? { ...point, name: nextValue } : { ...point, value: Math.max(0, Number(nextValue) || 0) }));
  }

  function removePoint(id: number) {
    setData((current) => current.filter((point) => point.id !== id));
    if (selected === id) setSelected(null);
    setMessage("Category removed from this chart.");
  }

  return <>
    <div className="eyebrow">UNIT 4 · VISUALIZATION WORKSHOP</div>
    <h1 className="title">Visualization studio</h1>
    <p className="subtitle">Change the data, choose a chart, and rotate a small 3D database model. The visuals respond immediately so you can explore how a design changes the story.</p>

    <div className="visual-lab-intro card"><div className="visual-orbit" aria-hidden="true"><span/><span/><span/><i>DATA</i></div><div><span className="tag">INTERACTIVE WORKSHOP</span><h2>One dataset. Different views.</h2><p>Select a department in the chart to inspect it, or edit the sample values below. These are fictional teaching values, not real university records.</p></div></div>

    <div className="section-head"><div><h2>Build a live chart</h2><p>Edits to a value or category update the visualization right away.</p></div><div className="chart-switch" role="group" aria-label="Chart type">{(["bar", "dot", "line"] as const).map((mode) => <button key={mode} className={`button small ${chart === mode ? "primary" : ""}`} onClick={() => setChart(mode)}>{mode === "bar" ? "▰ Bars" : mode === "dot" ? "● Dots" : "⌁ Line"}</button>)}</div></div>

    <div className="card live-chart-card">
      <div className="chart-title-row"><div><strong>Enrollment by department</strong><small>Illustrative count · select a mark to focus</small></div><span className="tag">{data.length} categories</span></div>
      {data.length === 0 ? <div className="empty">Add at least one category to start your chart.</div> : <div className="chart-scroll"><svg viewBox="0 0 720 350" role="img" aria-label={`${chart} chart of fictional department enrollment`}>
        <title>Enrollment by department; edit the sample data below to update this chart.</title>
        {[0, 1, 2, 3, 4, 5].map((tick) => { const amount = Math.round((max * tick) / 5); const position = tick / 5; if (chart === "line") { const y = 286 - position * 225; return <g key={tick}><line x1="190" y1={y} x2="660" y2={y} className="chart-gridline"/><text x="181" y={y + 4} textAnchor="end" className="chart-tick">{amount}</text></g>; } const x = 190 + position * 470; return <g key={tick}><line x1={x} y1="30" x2={x} y2="286" className="chart-gridline"/><text x={x} y="310" textAnchor="middle" className="chart-tick">{amount}</text></g>; })}
        <line x1="190" y1="286" x2="660" y2="286" className="chart-axis"/>
        {chart === "line" && <path d={chartPoints.map((entry, index) => `${index === 0 ? "M" : "L"} ${entry.x} ${entry.y}`).join(" ")} className="chart-line" fill="none"/>}
        {data.map((point, index) => { const row = chartPoints[index]; const y = 43 + index * Math.min(45, 220 / Math.max(data.length - 1, 1)); const width = (point.value / max) * 460; const dotX = 191 + width; const active = selected === point.id; return <g key={point.id} onClick={() => setSelected(active ? null : point.id)} className="chart-mark" role="button" tabIndex={0} aria-label={`${point.name}: ${point.value}`} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelected(active ? null : point.id); }}>
          {chart !== "line" && <text x="177" y={y + 4} textAnchor="end" className="chart-label">{point.name.length > 21 ? `${point.name.slice(0, 19)}…` : point.name}</text>}
          {chart === "bar" && <><rect x="191" y={y - 12} width={width} height="23" rx="7" className={active ? "chart-bar chart-bar-active" : "chart-bar"}/><text x={Math.min(650, 198 + width)} y={y + 4} className="chart-value">{point.value}</text></>}
          {chart === "dot" && <><line x1="191" y1={y} x2={dotX} y2={y} className="chart-stem"/><circle cx={dotX} cy={y} r={active ? 9 : 7} className={active ? "chart-dot chart-dot-active" : "chart-dot"}/><text x={Math.min(650, dotX + 12)} y={y + 4} className="chart-value">{point.value}</text></>}
          {chart === "line" && <><circle cx={row.x} cy={row.y} r={active ? 8 : 6} className={active ? "chart-dot chart-dot-active" : "chart-dot"}/><text x={row.x} y={row.y - 12} textAnchor="middle" className="chart-value">{point.value}</text><text x={row.x} y="310" textAnchor="middle" className="chart-tick">{point.name.length > 10 ? `${point.name.slice(0, 9)}…` : point.name}</text></>}
        </g>; })}
        <text x="425" y="340" textAnchor="middle" className="chart-axis-label">Students enrolled</text>
      </svg></div>}
      {selected !== null && data.find((point) => point.id === selected) && <div className="chart-selection">Selected: <strong>{data.find((point) => point.id === selected)?.name}</strong><span>{data.find((point) => point.id === selected)?.value} students</span></div>}
    </div>

    <div className="visual-data-layout">
      <section className="card data-editor-panel"><div className="section-head"><div><h2>Edit the sample</h2><p>Rename, change or remove a category.</p></div></div><div className="data-editor-list">{data.map((point, index) => <div className="data-editor-row" key={point.id}><span className="data-row-index">{String(index + 1).padStart(2, "0")}</span><input aria-label={`Category ${index + 1}`} value={point.name} onChange={(event) => updatePoint(point.id, "name", event.target.value)} onFocus={() => setSelected(point.id)} maxLength={24}/><input aria-label={`Value for ${point.name}`} type="number" min="0" value={point.value} onChange={(event) => updatePoint(point.id, "value", event.target.value)} onFocus={() => setSelected(point.id)}/><button className="icon-action" aria-label={`Remove ${point.name}`} onClick={() => removePoint(point.id)}>×</button></div>)}</div>
        <form className="add-data-form" onSubmit={addPoint}><input aria-label="New category" placeholder="New category" value={category} onChange={(event) => setCategory(event.target.value)} maxLength={24}/><input aria-label="New value" type="number" min="0" value={value} onChange={(event) => setValue(event.target.value)}/><button className="button small primary" type="submit">+ Add</button></form>{message && <p className="inline-feedback" role="status">{message}</p>}</section>

      <section className="card chart-coach-panel"><span className="tag">DESIGN COACH</span><h2>{chart === "bar" ? "Compare categories" : chart === "dot" ? "Read values precisely" : "Follow change across an order"}</h2><p>{chart === "bar" ? "Bar length makes category differences easy to compare. Keep a zero baseline so the differences stay honest." : chart === "dot" ? "Dots make values and gaps easy to scan without heavy bars. Use a shared horizontal scale." : "A line implies an order between values. Use it when the x-axis is time or sequence, not for unrelated categories."}</p><div className="design-rule"><span>01</span><div><strong>Give the units</strong><small>Say what the values count or measure.</small></div></div><div className="design-rule"><span>02</span><div><strong>Keep the source visible</strong><small>These example values are fictional.</small></div></div></section>
    </div>

    <div className="section-head"><div><h2>3D data model</h2><p>Rotate the model to inspect how a database can be explored along different dimensions.</p></div><span className="tag">CSS 3D · LIGHTWEIGHT</span></div>
    <div className="card data-cube-card"><div className="data-cube-stage"><div className="data-cube-world"><div className="data-cube" style={cubeStyle} aria-label={`3D data cube rotated ${rotationX} degrees vertically and ${rotationY} degrees horizontally`}>
        <div className="cube-face cube-front"><span>STUDENTS</span><b>1,248</b><small>Rows</small><i>student_id · city · year</i><div className="cube-mini-bars"><em/><em/><em/><em/></div></div>
        <div className="cube-face cube-back"><span>COURSES</span><b>32</b><small>Dimensions</small><i>course · faculty · credits</i></div>
        <div className="cube-face cube-right"><span>RESULTS</span><b>86.4%</b><small>Measure</small><i>average_score</i></div>
        <div className="cube-face cube-left"><span>TIME</span><b>2026</b><small>Dimension</small><i>term · month · year</i></div>
        <div className="cube-face cube-top"><span>FILTER</span><b>City</b><small>Delhi</small></div>
        <div className="cube-face cube-bottom"><span>INSIGHT</span><b>+12%</b><small>vs last term</small></div>
      </div></div></div><div className="cube-controls"><div><label htmlFor="cube-vertical">Vertical rotation <span>{rotationX}°</span></label><input id="cube-vertical" type="range" min="-15" max="65" value={rotationX} onChange={(event) => setRotationX(Number(event.target.value))}/></div><div><label htmlFor="cube-horizontal">Horizontal rotation <span>{rotationY}°</span></label><input id="cube-horizontal" type="range" min="-65" max="25" value={rotationY} onChange={(event) => setRotationY(Number(event.target.value))}/></div><p>This illustrative cube is a visual metaphor for dimensions and measures—not a rendered 3D database or a chart of real student records.</p></div></div>
    <div className="notice" style={{ marginTop: 14 }}><strong>Think like a designer:</strong> Which chart helps you compare these departments most accurately? Try changing the values, switch the chart, then rotate the cube to explore its measures and dimensions.</div>
  </>;
}
