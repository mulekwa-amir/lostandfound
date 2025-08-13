import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1)
  }
  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1)
    if (count <= 0) {
      setCount(0)
    }
  }

  return (
    <>
      
      <div className="container text-center mt-5">
        <h1 className="">Lost and Found</h1>
      <p className="">This is a simple app to demonstrate React features.</p>
      <p className="">Click the buttons below to increment or decrement the count.</p>
      <hr />
        <button className="btn btn-danger" onClick={handleDecrement}>
          decrement Count
        </button>
         <p className="m-2">count is {count}</p>
        <button onClick={handleIncrement} className="btn btn-primary">
          Increment Count
        </button>
      </div>
    </>
  )
}

export default App
