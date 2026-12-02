"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useProgress } from "@/components/CourseShell";
import { units } from "@/lib/course";

type ResumePoint = { unitId: number; lessonIndex: number };

export function HomeStats(){
  const {done}=useProgress();
  const total=units.reduce((sum,unit)=>sum+unit.lessons.length,0);
  return <div className="stat-grid"><div className="stat-card"><div className="stat-label">COURSE UNITS</div><div className="stat-value">05</div><div className="stat-note">Official syllabus coverage</div></div><div className="stat-card"><div className="stat-label">BEGINNER LESSONS</div><div className="stat-value">{total}</div><div className="stat-note">English + Hindi explanations</div></div><div className="stat-card"><div className="stat-label">YOUR PROGRESS</div><div className="stat-value">{done.length}<span style={{fontSize:14,color:"#888"}}> / {total}</span></div><div className="stat-note">Saved in this browser</div></div><div className="stat-card"><div className="stat-label">PRACTICE TOOLS</div><div className="stat-value">05</div><div className="stat-note">SQL · charts · ER · R · quiz</div></div></div>;
}

export function Dashboard(){
  const {done}=useProgress();
  const total=units.reduce((sum,unit)=>sum+unit.lessons.length,0);
  const [lastLesson,setLastLesson]=useState<ResumePoint|null>(null);
  useEffect(()=>{
    try {
      const saved=localStorage.getItem("itv301-last-lesson");
      if(saved) setLastLesson(JSON.parse(saved) as ResumePoint);
    } catch { setLastLesson(null); }
  },[]);
  const firstIncomplete=units.flatMap(unit=>unit.lessons.map((_,lessonIndex)=>({unitId:unit.id,lessonIndex}))).find(point=>!done.includes(`${point.unitId}-${point.lessonIndex}`));
  const validLast=lastLesson&&units.some(unit=>unit.id===lastLesson.unitId&&lastLesson.lessonIndex>=0&&lastLesson.lessonIndex<unit.lessons.length)?lastLesson:null;
  const resume=validLast&&!done.includes(`${validLast.unitId}-${validLast.lessonIndex}`)?validLast:firstIncomplete;
  const resumeUnit=resume?units.find(unit=>unit.id===resume.unitId):null;
  const resumeHref=resume?`/unit/${resume.unitId}/lesson/${resume.lessonIndex}`:"/questions";
  const resumeTitle=resume&&resumeUnit?resumeUnit.lessons[resume.lessonIndex].title:"All lessons complete — practise with the question bank";
  return <>
    <div className="eyebrow">STUDENT SPACE</div>
    <h1 className="title">Your learning dashboard</h1>
    <p className="subtitle">A simple view of what you’ve covered and what you can explore next.</p>
    <div className="stat-grid" style={{marginTop:22}}>
      <div className="stat-card"><div className="stat-label">LESSONS COMPLETED</div><div className="stat-value">{done.length}<span style={{fontSize:14,color:"#888"}}> / {total}</span></div><div className="progress-track" style={{marginTop:10}}><span style={{width:`${Math.round(done.length/total*100)}%`}}/></div></div>
      <div className="stat-card"><div className="stat-label">COURSE COMPLETION</div><div className="stat-value">{Math.round(done.length/total*100)}%</div><div className="stat-note">Keep a steady pace</div></div>
      <div className="stat-card"><div className="stat-label">LANGUAGE</div><div className="stat-value" style={{fontSize:21}}>English + हिंदी</div><div className="stat-note">Bilingual lesson notes</div></div>
      <div className="stat-card"><div className="stat-label">PRACTICE</div><div className="stat-value" style={{fontSize:21}}>Ready</div><div className="stat-note">Try a SQL query or quiz</div></div>
    </div>
    <section className="card" aria-label="Continue learning" style={{marginTop:22,padding:20,display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
      <div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2 style={{font:"22px Georgia",margin:"6px 0"}}>{resumeTitle}</h2><p className="subtitle" style={{fontSize:12}}>{resume?`Unit ${resume.unitId} · Lesson ${resume.lessonIndex+1} of ${resumeUnit?.lessons.length}`:"Nice work finishing every lesson. Keep practising with questions."}</p></div>
      <Link href={resumeHref} className="button primary">{resume?"Continue learning →":"Open question bank →"}</Link>
    </section>
    <div className="section-head"><div><h2>Your learning path</h2><p>Your lesson completion is stored on this device.</p></div></div>
    <div className="unit-grid">{units.map(unit=>{const completed=unit.lessons.filter((_,index)=>done.includes(`${unit.id}-${index}`)).length;return <Link href={`/unit/${unit.id}`} className="unit-card" key={unit.id}><div className="unit-number">0{unit.id}</div><div style={{flex:1}}><h3>{unit.title}</h3><p>{completed} of {unit.lessons.length} lessons completed</p><div className="progress-track" style={{marginTop:11}}><span style={{width:`${completed/unit.lessons.length*100}%`}}/></div></div></Link>})}</div>
  </>;
}

