import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { decrement, incrementByAmount } from './features/counter/counterSlice';
import { increment } from './features/counter/counterSlice';
import { reset } from './features/counter/counterSlice';
import { useState } from 'react';
function App() {
  const [amount,setAmount]=useState(0);
  const count=useSelector((state)=>state.counter.value);
  const dispatch=useDispatch();
  function handleIncrement(){
    dispatch(increment());
  }
  function handleDecrement(){
    dispatch(decrement());
  }
  function handleReset(){
    dispatch(reset());
  }
  function handleIncreByAmount(){
    dispatch(incrementByAmount(amount));
  }
  return (
  <div className='container'>
    <button className='increment'  onClick={handleIncrement}>+</button>
    <p>Count: {count}</p>
    <button className='decrement' onClick={handleDecrement}>-</button>   
    <br/>
    <br/>
    <button className='reset'onClick={handleReset}>Reset</button>   
    <br/>
    <br/>
    <input type='Number'
    value={amount}
    placeholder='Enter Amount'
    onChange={(e)=>setAmount(e.target.value)}/>
    <br/>
    <br/>
    <button className='amount' onClick={handleIncreByAmount}>Increment By Amount</button>
  </div>
  )
}

export default App
