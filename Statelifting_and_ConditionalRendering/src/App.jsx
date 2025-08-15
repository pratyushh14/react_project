
import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Logoutbtn from './components/Logoutbtn';
import Loginbtn from './components/Loginbtn';
function App() {
  
  // const[name,setName]=useState("");
  const[isLoggedIn,setLogin]=useState(true);
  if(!isLoggedIn){
    return(
      <Loginbtn/>
    )
  }
    return(
      <div><h1>Welcome everyone to codehelp</h1>
  <div>
    {isLoggedIn && <Logoutbtn/>}
    </div>
  </div>
    )
 
  //  <div>
  //  <Card  title="card1" name={name}  setName={setName} />
  //  <Card  title="card2" name={name}  setName={setName} />
  //  <Card  title ="card2" name={name}  setName={setName} />
  //  </div>
    // if(isLoggedIn){
    //   return (
    //     <Logoutbtn />
    //   )
    // }
    // else{
    //   return(
    //     <Loginbtn />
    //   )
    // }

  //   return(
  //   <div>
  //     {isLoggedIn ? <Logoutbtn/>:<Loginbtn/> } 
  //   </div>
  //  )
  
}

export default App
