import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserCard from './components/UserCard'
import download from "./assets/download.jpeg"
import pic1 from "./assets/pic1.jpeg"
import pic2 from "./assets/pic2.jpeg"
import Button12 from './components/Button12'

function App() {
const [count,setCount]=useState(0);
function handleClick(){
    setCount(count+1);
}

  return (
    <div>
      <Button12 handleClick={handleClick} text='click'>
      <h1>{count}</h1>
      </Button12>
    </div>
    // <div className='container'>
    //   <UserCard name="love" desc="1" image={download} style={{"border-radius":"10px"}}/>
    //    <UserCard name="lovepappu" desc="2" image={pic1}/>
    //     <UserCard name="lovetatti" desc="3" image={pic2}/>
    // </div>
  )
}

export default App
