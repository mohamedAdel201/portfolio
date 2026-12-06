import { useState } from 'react'
import Header from "./components/Header/Header.jsx"
import Hero from "./components/Hero/Hero.jsx"
import Main from "./components/main/Main.jsx"
import Contact from "./components/contact/Contact.jsx"
import Footer from './components/Footer/Footer.jsx'
function App() {

  return (
   <div id='up' className='container'>
      <Header/>
      <Hero/>
      <div className='divider' ></div>
      <Main/>
      <div className='divider' ></div>
      <Contact/>
      <div className='divider' ></div>
      <Footer/>
      <a href="#up">
        <button className='scroll2top'>
          <i className='icon-angle-up'></i>
        </button>
      </a>
    </div>
  )
}

export default App
