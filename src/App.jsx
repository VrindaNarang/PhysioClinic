import Hero from "./components/Hero"

import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu1 from './components/Menu1'


function App() {


  return (
    <>
     <Router>
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
           
            <Menu1 />
           
         <Footer />
          </>
        } />
       


      </Routes>
    </Router>
    </>
  )
}

export default App
