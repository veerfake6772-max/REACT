import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'

import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import "bootstrap/dist/css/bootstrap.min.css"

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<AboutUs />} />
          <Route path='/contact' element={<ContactUs />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App