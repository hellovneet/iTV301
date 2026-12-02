"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { quiz, units } from "@/lib/course";
import { useProgress } from "@/components/CourseShell";

export default function UnitPage() {
  const params = useParams();
  const unit = units.find((item) => item.id === Number(params.id));
  const { done, toggle } = useProgress();
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const routeLesson = Number(params.lesson || 0);
  useEffect(() => {
    setAnswer(null);
    setChecked(false);
    if (unit) localStorage.setItem("itv301-last-lesson", JSON.stringify({ unitId: unit.id, lessonIndex: routeLesson }));
  }, [unit?.id, routeLesson]);
  if (!unit) return <div className="empty">Unit not found.</div>;

  const index = Math.min(Math.max(Number(params.lesson || 0), 0), unit.lessons.length - 1);
  const lesson = unit.lessons[index];
  const unitQuestions = quiz.filter((item) => item.unit === unit.id);
  const selfCheck = unitQuestions[index % unitQuestions.length];
  const key = `${unit.id}-${index}`;
  const completed = unit.lessons.filter((_, i) => done.includes(`${unit.id}-${i}`)).length;
  const hasTopics = "topics" in lesson;
  const hasPractice = "practice" in lesson;
  const next = index < unit.lessons.length - 1
    ? `/unit/${unit.id}/lesson/${index + 1}`
    : unit.id < 5 ? `/unit/${unit.id + 1}` : "/questions";
  const nextLabel = index < unit.lessons.length - 1
    ? "Next lesson →"
    : unit.id < 5 ? "Next unit →" : "Practice questions →";

  return <>
    <div className="eyebrow">UNIT 0{unit.id} · {unit.title.toUpperCase()}</div>
    <h1 className="title">{unit.title}</h1>
    <p className="subtitle">{unit.summary}<br/><span className="hindi" style={{ display: "inline-block", marginTop: 7 }}>{unit.hi}</span></p>
    {[1, 2, 3, 4, 5].includes(unit.id) && <div className="notice" style={{ marginTop: 16 }}><strong>Unit {unit.id} learning path:</strong> {unit.lessons.length} detailed beginner lessons built from the lecture PDFs, with examples and guided practice.</div>}
    <div className="section-head"><div><h2>Learn by lesson</h2><p>Start with the idea, see an example, then check your understanding.</p></div><span className="tag orange">{done.includes(key) ? "Lesson complete" : "Beginner friendly"}</span></div>
    <div className="lesson-layout">
      <aside className="card lesson-list">
        <div className="source-heading" style={{ padding: "7px 10px" }}>IN THIS UNIT</div>
        {unit.lessons.map((item, i) => <Link key={item.title} href={`/unit/${unit.id}/lesson/${i}`} className={i === index ? "lesson-link active" : "lesson-link"}><span style={{ color: "#a7a39b", marginRight: 7 }}>{String(i + 1).padStart(2, "0")}</span>{item.title}</Link>)}
        <div style={{ padding: "15px 10px 5px" }}><div className="source-heading">UNIT PROGRESS · {completed}/{unit.lessons.length}</div><div className="progress-track" style={{ marginTop: 8 }}><span style={{ width: `${completed / unit.lessons.length * 100}%` }}/></div></div>
      </aside>
      <article className="card lesson-body">
        <div className="eyebrow">LESSON {String(index + 1).padStart(2, "0")} · {[1, 2, 3, 4, 5].includes(unit.id) ? `UNIT ${unit.id} LECTURE NOTES` : "COURSE LESSON"}</div>
        <h2>{lesson.title}</h2>
        <div className="tag">Learn the idea</div>
        <p>{lesson.en}</p>
        {hasTopics && <><h3>Key ideas</h3><ul className="topic-list">{lesson.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></>}
        <h3>इसे आसान भाषा में</h3><p className="hindi">{lesson.hi}</p>
        <h3>Example</h3><p>{lesson.example}</p>
        <h3>Quick check</h3><div className="notice"><strong>Pause and think:</strong> {lesson.check}</div>
        {hasPractice && <><h3>Try it yourself</h3><p className="subtitle" style={{ fontSize: 12, marginBottom: 11 }}>Pehle khud socho; hint tab kholen jab zaroorat ho. पहले खुद सोचें; ज़रूरत हो तो संकेत खोलें।</p><div className="practice-list">{lesson.practice.map((item, i) => <div className="practice-card" key={item.prompt}><div className="practice-number">0{i + 1}</div><div className="practice-content"><strong>{item.prompt}</strong><details><summary>Show a hint</summary><p>{item.hint}</p></details></div></div>)}</div></>}
        {selfCheck && <section className="card" aria-labelledby="lesson-self-check" style={{ marginTop: 22, padding: 16 }}><div className="eyebrow">ONE-MINUTE PRACTICE · UNIT {unit.id}</div><h3 id="lesson-self-check" style={{ marginTop: 6 }}>Quick self-check</h3><p style={{ margin: "0 0 10px", fontWeight: 600 }}>{selfCheck.q}</p><p className="subtitle" style={{ fontSize: 12, marginBottom: 10 }}>Pehle yaad se jawab socho, phir option chuno. पहले याद से उत्तर सोचें, फिर विकल्प चुनें।</p><div>{selfCheck.options.map((option, i) => <button type="button" key={option} className={`quiz-option ${answer === i ? "selected" : ""} ${checked && i === selfCheck.answer ? "correct" : ""}`} aria-pressed={answer === i} onClick={() => { setAnswer(i); setChecked(false); }}>{String.fromCharCode(65 + i)}. {option}</button>)}</div>{checked && answer !== null && <p role="status" style={{ fontSize: 12, color: answer === selfCheck.answer ? "var(--green)" : "var(--danger)" }}>{answer === selfCheck.answer ? "Correct — nice work!" : `Not quite. Review this idea: ${selfCheck.options[selfCheck.answer]}.`}</p>}<button type="button" className="button primary" disabled={answer === null} onClick={() => setChecked(true)}>{checked ? "Check again" : "Check my answer"}</button></section>}
        <div className="action-row" style={{ justifyContent: "space-between" }}><button className="button" onClick={() => toggle(key)}>{done.includes(key) ? "✓ Completed · undo" : "Mark lesson complete"}</button><Link className="button primary" href={next}>{nextLabel}</Link></div>
      </article>
    </div>
  </>;
}

