import React from 'react'
import { Route, Routes } 
from 'react-router-dom'
import HomePege from './pages/HomePage'
import VideoPage from './pages/VideoPage'
const App = () => {
  return (
  <Routes>
    <Route path='/' element={<HomePege/>}/>
    <Route path='/video'video element={<VideoPage/>}/>
  </Routes>
  )
}

export default App