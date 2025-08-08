import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(2);

function Lucky({luck, setluck}){
  return (
    <div>
      Lucky number is {luck}
      <button onClick={() => setluck((luck) => Math.floor(Math.random() * 100))}>
        Generate Lucky Number
      </button>
      <p>
        The Lucky number is {luck}
      </p>
    </div>
  );
}

function Profile(){
  return(
    <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Image"></img>
    );
}
function Number({count, setCount}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(true)}>
        Show Count
      </button>
      {show && <div>Count is {count}</div>}
    </div>
  ); 
}

return (
  <>
    <div>
      <a href="https://vite.dev" target="_blank">
        <img src={viteLogo} className="logo" alt="Vite logo" />
      </a>
      <a href="https://react.dev" target="_blank">
        <img src={reactLogo} className="logo react" alt="React logo" />
      </a>
      <Profile />
      <Profile />
      <Profile />
    </div>
    <h1>Vite + React</h1>
    
    <div className="card">
      <button onClick={() => setCount((count + 1))}>
        count is {count}
      </button>
      <button onClick={() => setCount(0)}>
        Reset, now count is {count}
      </button>
      <Lucky luck={count} setluck={setCount}  />
    </div>
    <p className="read-the-docs">
      Click on the Vite and React logos to learn more
    </p>
  </>
)
}
export default App
