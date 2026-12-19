import React from 'react'
import Home from './pages/home'
import {Routes, Route} from "react-router"
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Products from './pages/Products'
import Login from './pages/Login'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/About' element={<About />} />
      <Route path='/Services' element={<Services />} />
      <Route path='/Contact' element={<Contact />} />
      <Route path='/Products' element={<Products />} />
      <Route path='/Login' element={<Login />} />
    </Routes>
   
    </>
  )
}

export default App