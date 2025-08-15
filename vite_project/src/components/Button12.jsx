import React from 'react'

const Button12 = (props) => {
  return (
    <div>
        {props.children}
      <button onClick={props.handleClick}> {props.text}</button>
    </div>
  )
}

export default Button12
