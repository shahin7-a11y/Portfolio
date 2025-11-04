import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter } from "react-router-dom";
import { Homepage } from './pages/Home/Home';
import { Sign } from './pages/sign/Sign';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Homepage/>} />
          <Route path='sign' element={<Sign/>}/>

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
