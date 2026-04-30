import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [word, setWord] = useState("");
const sentences = [
  "The quick brown fox jumps over the lazy dog",
  "React makes building UI simple and fast",
  "Practice improves your coding skills every day"
];
function Start(){
  setIsRunning(true);
  setWord(sentences[Math.floor(Math.random() * sentences.length)]);
  setText("");
  setTime(0);
}
useEffect(() => { 
  
   let interval = null;
  if(isRunning){
    interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  }
  
  return () => {
    if (interval) clearInterval(interval);
  };
}, [isRunning]);
function checkWord(newValue) {
if (newValue.trim() === word.trim()) {
  setIsRunning(false);
}}


return (
  <div className="timing">
    <h1>Typing Speed Timer</h1>
    <p>Time: {time} seconds</p>
    <h2 className="word">Word:{word} </h2>
    <button onClick={Start}>Start</button>
    <form onSubmit={(e) => e.preventDefault()}>
    <input
      type="text"
      value={text}
      disabled={!isRunning}
      onChange={(e) => {
        const newValue = e.target.value;
        setText(newValue);
        checkWord(newValue);
      }}
      placeholder="Start typing..."
      
    />
    </form>
  </div>
)
}