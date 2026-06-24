import React, { useEffect, useState } from 'react'
import Greeting from './Greeting';

export default function App() {
  // let name = "Gamana";
  const [name, setName] = useState("Gamana");
  const [color, setColor] = useState("Green");
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  });

  return (
    <div>
      <Greeting name={name}/>
      <button onClick={() => setName("Nalina")}>click for change</button>
      <h2>My rfav color is {color}!</h2>
      <button onClick={() => setColor("Black")}>Reveal color</button>
      <h2>The count is {count}!</h2>
      <button onClick={() => setCount(count + 1)}>Count color</button>
      <h1>The time start now {count}!</h1>
    </div>
  );
}

