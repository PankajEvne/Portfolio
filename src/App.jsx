import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Projects from './Pages/Projects'
import Resume from './Pages/Resume'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
export default function App() {
  return (
    <>
      <Navbar/>
      <div id='home'><Home /></div>
      <div id='about'><About /></div>
      <div id='projects'><Projects /></div>
      <div id='resume'><Resume/></div>
      <div id='blog'><Blog/></div>
      <div id='contact'><Contact/></div>
    </>
  )
}
