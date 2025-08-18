import './App.css'
import {
  createBrowserRouter,
  RouterProvider
  
} from "react-router-dom";
import Home from './components/Home';
import About from './components/About';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import ParaComp from './components/ParaComp';

const router=createBrowserRouter(
  [
    {
      path:"/",
      element:<div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:"/About",
      element:<div>
        <Navbar/>
        <About/>
      </div>
    },
    {
      path:"/Dashboard",
      element:<div>
        <Navbar/>
        <Dashboard/>
      </div>
    },
    {
      path:"/student/:id",
      element:<div>
        <Navbar/>
        <ParaComp/>
      </div>
    }
  ]
);
function App() {
 

  return (
   <div>
    <RouterProvider router={router}/>
   </div>
  )
}

export default App
