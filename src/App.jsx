import './App.css'
import Navbar from './components/header/Navbar'
import { useState } from 'react';
import Products from './components/views/Products';



function App() {
   const [count,setCount] = useState(0);

 const incCount = () => {
  setCount(count + 1);
 }
 const decCount = () => {
  setCount(count - 1);
 }
  return (
    <div>
      <Navbar name="Products1" />
      <h1>Count: {count}</h1>
      <button onClick={incCount}>Increment</button>
      <button onClick={decCount}>Decrement</button>
      <Products />
    </div>
  )
}

export default App