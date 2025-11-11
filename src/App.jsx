import './App.css'
import Counter from './Counter';
import Friends from './Friends';
import Team from './Team';
import User from './User';

function App() {
  function handleClick() {
    alert("Button Click");
  }

  const handleClick2 = () => {
    alert("Button Clicked 2")
  }

  const handleClick4 = (num) => {
    alert("Result: " + (num + 8));
  }

  return (
    <>
      <h3>React Core Concept Part-2</h3>
      <Friends></Friends>
      <User></User>
      <Team></Team>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click 2</button>
      <button onClick={() => { alert("Clicked 3 successfully") }}>Click 3</button>
      <button onClick={() => { handleClick4(5) }}>Clicked for View Result</button>
    </>
  )
}

export default App
