import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate();
    function handler(){
        navigate('/About');
    }
  return (
    <div>
      Home Page
      <br/>
      <button onClick={handler}>Move to about page</button>
    </div>
  )
}

export default Home
