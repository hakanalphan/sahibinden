import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Login from './components/Login'
import SignUp from './components/SignUp'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Advertise from './components/Advertise'
import productList from './components/ProductList'
import ProductList from './components/ProductList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div  style={{justifyContent:'space-between'}} >
        <Router>
          <Routes>
            <Route path="/" element={<Header/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/Signup" element={<SignUp/>}/>
            <Route path="/productlist" element={<ProductList/>}/>


            <Route path="/advertise" element={<Advertise/>}/>
     
          </Routes>
        </Router>
          
      </div>
      
    </>
  )
}

export default App
