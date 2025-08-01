
import Navbar from './components/Navbar'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Form from './pages/Form'
import Project from './pages/Project'
import Skills from './pages/Skills'
import Footer from './components/Footer'

function App() {


  return (
    <>
     <Header/>
     <Navbar/>
     <Home/>
     <About/>
      <Project/>
      <Skills/>
     <Form/>
     <Footer/>
        
    </>
  )
}

export default App;
