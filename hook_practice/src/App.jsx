import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
 const [count, setCount] = useState(5);

  const addValue = () => {
    if(count >= 20){
      return;
    }
    setCount(count + 1);
  };

  const removeValue = () => {
    if(count <= 0){
      return;
    }
    setCount(count - 1);
  };

  return (
    <>
       <h1> Hook Practice </h1>
       <h2>Count: {count}</h2>

       <button onClick={addValue}>Add Value</button>
       <br />
       <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
