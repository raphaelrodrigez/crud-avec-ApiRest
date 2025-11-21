import React from  "react"
// import "./style.css"
import './index.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Tableau from "./composants/Tableau"

export default function App(){

  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Tableau/>}/>
    </Routes>
    </BrowserRouter>
   )
}