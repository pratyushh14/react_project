
import './App.css'
import { createContext, useState } from 'react'
import ChildA from './components/ChildA';
const UserContext = createContext();
function App() {
  const[user,setUser]=useState({name:"love"});
  // const[count,setCount]=useState(0);
  // const[total,setTotal]=useState(0);
  //run on each render
//  useEffect(() => {
//    alert("updation on each run")
//  })

//run on first render
// useEffect(() => {
//   alert("run on first render only");
// }, [])
//run every time count is updated
// useEffect(() => {
//  alert("each time count in updated")
// }, [count])

//multiple dependencies
// useEffect(() => {
// alert("each timecount/total is updated")  
// }, [count,total])

//  function handle(){
//   setCount(count+1);
//  }
//  function totalhandle(){
//   setTotal(total+1);
//  }
 
  return (
    <>
  {/* //   <div>
  //    <button onClick={handle}>click me</button>
  //    <br />
  //    Count is:{count}
  //    <br />
  //    <button onClick={totalhandle}>click me</button>
  //    <br />
  //    total is:{total}
  //  </div> */}
  <UserContext.Provider value={user}><ChildA/></UserContext.Provider>
    
  </>
  )
}

export default App
export {UserContext}