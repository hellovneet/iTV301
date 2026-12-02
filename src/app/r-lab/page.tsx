"use client";

import { useState } from "react";

type Exercise = { title: string; code: string; expected: string };

const exercises: Exercise[] = [
  { title: "Create and filter a vector", code: `scores <- c(72, 91, 65, 84)
scores[scores >= 80]
sort(scores)`, expected: "Logical indexing keeps the scores of 80 or higher; sort() orders the selected values." },
  { title: "Use a condition and a loop", code: `score <- 72
if (score >= 40) {
  result <- "Pass"
} else {
  result <- "Retry"
}
for (i in 1:3) print(i)`, expected: "The condition selects a label, then the for loop visits 1, 2 and 3." },
  { title: "Create and inspect a data frame", code: `students <- data.frame(
  name = c("Asha", "Kabir"),
  score = c(86, 74),
  group = factor(c("A", "B"))
)
names(students)
summary(students)`, expected: "The frame stores one variable per column; names() lists the columns and summary() gives an overview." },
  { title: "Read and inspect a CSV", code: `cars <- read.csv("cars.csv")
names(cars)
head(cars)
summary(cars)`, expected: "These commands load the table, list columns, preview rows and summarize each column." },
  { title: "Make a labeled bar plot", code: `data("VADeaths")
barplot(VADeaths[1:3, "Rural Male"],
  col = c("#999999", "#E69F00", "#56B4E9"),
  main = "Death rates by age group",
  xlab = "Age group", ylab = "Rate")`, expected: "barplot() compares category values; color, title and axis labels clarify what the chart shows." },
  { title: "Build a histogram", code: `hist(cars$cylinders, breaks = 5,
  col = "lightblue", border = "steelblue",
  main = "Cylinder distribution",
  xlab = "Number of cylinders", ylab = "Frequency")`, expected: "The histogram groups a quantitative variable into bins; changing breaks changes the intervals." },
  { title: "Summarize and test", code: `summary(cars$km_per_litre)
var(cars$km_per_litre)
t.test(score ~ group, data = students)`, expected: "Summary functions describe values; the t-test compares group means when its assumptions and data design are appropriate." },
  { title: "Fit and inspect a linear model", code: `fit <- lm(km_per_litre ~ weight, data = cars)
summary(fit)
plot(fit)
anova(fit)`, expected: "lm() fits a model; summary(), diagnostic plots and anova() help inspect it. Results do not establish causation by themselves." },
];

export default function RLab() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const exercise = exercises[index];
  return <>
    <div className="eyebrow">UNIT 5 · GUIDED EXERCISES</div>
    <h1 className="title">R guided lab</h1>
    <p className="subtitle">Practice reading R code and predicting what it does, one step at a time. यह guided अभ्यास है, real R console नहीं।</p>
    <div className="notice" style={{ marginTop: 17 }}><strong>Important:</strong> This is a guided simulation. Code is displayed for learning and is not run here; no real R runtime is connected. इस page पर R commands execute नहीं होते।</div>
    <div className="section-head"><div><h2>Exercise {String(index + 1).padStart(2, "0")} · {exercise.title}</h2><p>Read the code, predict the result, then reveal the explanation.</p></div><span className="tag">Guided · not executed</span></div>
    <div className="card"><pre className="sql-editor" style={{ minHeight: 155, margin: 0 }}>{exercise.code}</pre><div className="action-row"><button className="button primary" onClick={() => setRevealed(!revealed)}>{revealed ? "Hide explanation" : "Show explanation"}</button><button className="button" onClick={() => { setIndex((index + 1) % exercises.length); setRevealed(false); }}>Next exercise →</button></div>{revealed && <div className="notice" style={{ marginTop: 13 }}>{exercise.expected}</div>}</div>
    <div className="section-head"><div><h2>What real execution needs</h2><p>Install R and use RStudio or another R console to run these commands against real data.</p></div></div>
    <div className="unit-grid">{["Vectors, factors & data frames", "Descriptive summaries & plots", "Chi-square and t tests", "Linear, polynomial & multiple regression"].map((item, i) => <div className="unit-card" key={item}><div className="unit-number">{i + 1}</div><div><h3>{item}</h3><p>Study each command here, then execute it in a configured R environment.</p></div></div>)}</div>
  </>;
}

