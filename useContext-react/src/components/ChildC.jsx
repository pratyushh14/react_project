import React, { useContext } from 'react'
import { ThemeContext } from '../App'


const ChildC = () => {
const {theme,setTheme}=useContext(ThemeContext);
function handlerclick(){
    if(theme ==='light')
        setTheme('dark')
    else
        setTheme('light')
}
  return (
    <div>
     <button onClick={handlerclick}>
        Change theme
     </button>
    </div>
  )
}

export default ChildC
