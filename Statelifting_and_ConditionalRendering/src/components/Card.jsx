import React from 'react'

const Card = (props) => {
  return (
    <div>
      <input type='text' onChange={(e)=>props.setName(e.target.value)}/>
      <p>name state variable ki value inside{props.title} card: {props.name}n</p>
    </div>
  )
}

export default Card
