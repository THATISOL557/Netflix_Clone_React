import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Details from './pages/Details'

function App() {
  return (
    <>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/details/:slug' element={<Details />} />
            </Routes>   
    </>
  )
}

export default App