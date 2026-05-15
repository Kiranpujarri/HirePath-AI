import { useState } from "react";
import { generateLessons } from "../services/openai";

export function AILearning() {
  
  const lessons = [
  {
    title: "SQL Basics",
    duration: "30 mins",
    content:
      "SQL is used to manage and query relational databases. In this lesson you will learn SELECT statements, filtering, sorting, and joins."
  },
  {
    title: "Python Basics",
    duration: "30 mins",
    content:
      "Python is used in data engineering for automation and processing. In this lesson you will learn variables, loops, functions, and basic scripting."
  },
  {
    title: "PySpark",
    duration: "30 mins",
    content:
      "PySpark is used for large-scale distributed data processing. In this lesson you will learn Spark DataFrames, transformations, and actions."
  }
]; 
const [currentLesson, setCurrentLesson] = useState(0);
async function testAI() {
  const result = await generateLessons(
    "Data Engineer with SQL, Python, PySpark, Azure Data Factory"
  );

  console.log(result);
}
 return (
    
    <div className="min-h-screen bg-[#020817] text-white p-8">
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          JD Crash Course
        </h1>

        <p className="text-gray-400">
          Complete this personalized 3-hour preparation roadmap.
        </p>
      </div>

      <div className="bg-[#0f172a] rounded-2xl p-6 border border-gray-800">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">
            {lessons[currentLesson].title}
          </h2>

          <span className="text-cyan-400">
              {lessons[currentLesson].duration}
          </span>
        </div>

        <div className="bg-[#111827] rounded-xl h-[300px] flex items-center justify-center mb-6">
          <p className="text-gray-400 text-lg">
            {lessons[currentLesson].content}
          </p>
        </div>

        <div className="w-full bg-gray-800 h-3 rounded-full mb-6">
          <div className="bg-cyan-500 h-3 rounded-full w-[16%]"></div>
        </div>

        <div className="flex gap-4">

  <button
    onClick={testAI}
    className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold"
  >
    Test AI
  </button>

  <button
  onClick={() => {
    const speech = new SpeechSynthesisUtterance(
      lessons[currentLesson].content
    );

    speech.lang = "en-US";
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
  }}
  className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold"
>
    ▶ Start Voice Lesson
  </button>

          <button
  onClick={() => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  }}
  className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold"
>
  Next Lesson
</button>

        </div>

      </div>
    </div>
  );
}
