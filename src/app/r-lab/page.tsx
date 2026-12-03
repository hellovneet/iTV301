"use client";

import { useState } from "react";

type Exercise = {
  title: string;
  focus: string;
  code: string;
  prediction: string;
  question: string;
  choices: string[];
  answer: number;
  hindi: string;
};
const code = (lines: string[]) => lines.join("\n");

const exercises: Exercise[] = [
  { title: "Filter a vector", focus: "Vectors · logical indexing", code: code(["scores <- c(72, 91, 65, 84)", "scores[scores >= 80]"]), prediction: "[1] 91 84", question: "Which scores remain after the logical filter?", choices: ["72 and 65", "91 and 84", "All four values", "Only 80"], answer: 1, hindi: "Condition TRUE होने पर उसी जगह के vector values चुने जाते हैं।" },
  { title: "Follow a condition", focus: "if / else", code: code(["score <- 72", "if (score >= 80) {", "  result <- \"Strong\"", "} else if (score >= 40) {", "  result <- \"Pass\"", "} else {", "  result <- \"Retry\"", "}"]), prediction: "result = Pass", question: "Which label is assigned when score is 72?", choices: ["Strong", "Pass", "Retry", "No value"], answer: 1, hindi: "पहली condition FALSE है, दूसरी TRUE है, इसलिए ‘Pass’ चुना जाता है।" },
  { title: "Read a data frame", focus: "Data frames · rows and columns", code: code(["students <- data.frame(", "  name = c(\"Asha\", \"Kabir\"),", "  score = c(86, 74)", ")", "nrow(students)", "names(students)"]), prediction: "2 observations · 2 variables", question: "How many observations and variables are in this table?", choices: ["2 observations, 2 variables", "2 observations, 1 variable", "1 observation, 2 variables", "4 observations"], answer: 0, hindi: "दोनों names एक-एक column हैं और हर row एक student है।" },
  { title: "Summarize numeric values", focus: "mean · median · spread", code: code(["values <- c(2, 4, 8)", "mean(values)", "median(values)"]), prediction: "Mean: 4.666667 · median: 4", question: "Which pair gives the mean first, then the median?", choices: ["4, then 4.6667", "4.6667, then 4", "8, then 2", "6, then 6"], answer: 1, hindi: "Mean सभी values का औसत है; median क्रम में बीच की value है।" },
  { title: "Choose a clear bar plot", focus: "Categories · barplot()", code: code(["counts <- c(31, 42, 27)", "names(counts) <- c(\"Physics\", \"CS\", \"Math\")", "barplot(counts, ylab = \"Students\")"]), prediction: "Three bars compare category counts; the y-axis is students.", question: "What does the height of each bar represent?", choices: ["A category's student count", "The order of the category", "A histogram bin width", "A regression residual"], answer: 0, hindi: "हर bar की ऊँचाई उस category का count दिखाती है।" },
  { title: "Read a histogram", focus: "Distribution · bins", code: code(["hours <- c(1, 2, 2, 3, 4, 5, 6)", "hist(hours, breaks = 4,", "  xlab = \"Study hours\",", "  ylab = \"Frequency\")"]), prediction: "Adjacent bins group numeric study-hour values; their heights show frequency.", question: "Why can changing breaks change the picture?", choices: ["It changes the number of observations", "It changes how values are grouped into intervals", "It converts hours into categories permanently", "It sorts the original vector"], answer: 1, hindi: "Breaks बदलने से intervals की सीमाएँ/संख्या बदलती हैं; मूल values नहीं बदलतीं।" },
  { title: "Pick a suitable test", focus: "table · t.test() · fisher.test()", code: code(["# Compare scores between two groups", "t.test(score ~ group,", "  data = students)"]), prediction: "A test summary is produced only in a real R session.", question: "When is this formula a sensible starting point?", choices: ["Compare a numeric score between two groups", "Count each city in a table", "Draw a histogram", "Rename a column"], answer: 0, hindi: "यह numeric score को दो groups के बीच compare करने का शुरुआती रूप है; assumptions भी जाँचें।" },
  { title: "Think carefully about a model", focus: "lm() · association", code: code(["fit <- lm(score ~ hours,", "  data = students)", "summary(fit)", "plot(fit)"]), prediction: "Model estimates an association; plots help inspect residual patterns.", question: "Does a positive fitted relationship prove study hours caused higher scores?", choices: ["Yes, any model proves cause", "No, association alone does not establish causation", "Only if the plot is colorful", "Yes, if the sample has two rows"], answer: 1, hindi: "Model का संबंध अपने आप causation साबित नहीं करता; design और assumptions ज़रूरी हैं।" },
];

export default function RLab() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);
  const exercise = exercises[index];

  function selectExercise(nextIndex: number) {
    setIndex(nextIndex);
    setChoice(null);
    setChecked(false);
  }

  function checkAnswer() {
    if (choice === null) return;
    setChecked(true);
    if (choice === exercise.answer && !completed.includes(index)) {
      setCompleted((current) => [...current, index]);
    }
  }

  return <>
    <div className="eyebrow">UNIT 5 · R READING WORKSHOP</div>
    <h1 className="title">R guided lab</h1>
    <p className="subtitle">Read a short R example, predict what it means, then check your understanding. छोटे code को पढ़ें, उसका अनुमान लगाएँ और फिर अपनी समझ जाँचें।</p>
    <div className="notice r-runtime-note"><strong>No R engine is connected.</strong> These examples are not executed or simulated by this page. The prediction is a teaching reference; run the code in RStudio or the R console for actual output. Your multiple-choice answer is checked locally in this browser.</div>
    <div className="r-lab-progress"><div><span className="tag">PRACTICE PATH</span><strong>{completed.length} <small>/ {exercises.length} checked</small></strong></div><div className="progress-track"><span style={{ width: (completed.length / exercises.length * 100) + "%" }}/></div></div>
    <div className="r-exercise-layout">
      <nav className="r-exercise-nav" aria-label="R practice exercises">
        {exercises.map((item, itemIndex) => <button key={item.title} className={"r-exercise-step " + (index === itemIndex ? "active " : "") + (completed.includes(itemIndex) ? "complete" : "")} onClick={() => selectExercise(itemIndex)}><span>{completed.includes(itemIndex) ? "✓" : String(itemIndex + 1).padStart(2, "0")}</span><small>{item.title}</small></button>)}
      </nav>
      <section className="r-exercise-card card">
        <div className="r-exercise-heading"><div><span className="tag">{exercise.focus}</span><h2>{exercise.title}</h2><p>{exercise.hindi}</p></div><span className="r-step-count">{String(index + 1).padStart(2, "0")} / {String(exercises.length).padStart(2, "0")}</span></div>
        <div className="r-code-label"><span>R code · read only</span><span>Not executed here</span></div>
        <pre className="r-code-block"><code>{exercise.code}</code></pre>
        <fieldset className="r-prediction"><legend>{exercise.question}</legend><div className="r-answer-list">
          {exercise.choices.map((option, optionIndex) => {
            const correct = optionIndex === exercise.answer;
            const selected = optionIndex === choice;
            const state = checked && correct ? "correct" : checked && selected ? "incorrect" : selected ? "selected" : "";
            return <label className={"r-answer-option " + state} key={option}><input type="radio" name={"r-answer-" + index} checked={selected} onChange={() => { setChoice(optionIndex); setChecked(false); }}/><span>{option}</span>{checked && correct && <b>✓</b>}</label>;
          })}
        </div></fieldset>
        <div className="r-exercise-actions"><button className="button primary" disabled={choice === null} onClick={checkAnswer}>{checked ? (choice === exercise.answer ? "✓ Correct" : "Check again") : "Check my prediction"}</button><button className="button" onClick={() => selectExercise((index + 1) % exercises.length)}>{index === exercises.length - 1 ? "Restart path →" : "Next exercise →"}</button></div>
        {checked && <div className={"r-feedback " + (choice === exercise.answer ? "r-feedback-correct" : "r-feedback-try")} role="status"><strong>{choice === exercise.answer ? "Good reading." : "Not quite. Read the example once more."}</strong><div className="r-predicted-output"><span>Expected result · reference only</span><code>{exercise.prediction}</code></div><p>{exercise.hindi}</p></div>}
      </section>
    </div>
    <div className="section-head"><div><h2>Want to run the code for real?</h2><p>Use an R installation; this guided lab intentionally does not claim to execute it.</p></div></div>
    <div className="unit-grid">
      <div className="unit-card"><div className="unit-number">1</div><div><h3>Install R</h3><p>Use the official R distribution for your operating system.</p></div></div>
      <div className="unit-card"><div className="unit-number">2</div><div><h3>Open RStudio or R console</h3><p>Paste one small example and run it to see the real output.</p></div></div>
      <div className="unit-card"><div className="unit-number">3</div><div><h3>Bring your own CSV</h3><p>Keep the file path and column names consistent with the example.</p></div></div>
    </div>
  </>;
}

