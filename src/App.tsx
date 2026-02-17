import NavBar from './components/NavBar/NavBar'
import Home from './pages/Home/Home';
import './App.css';
import { FoodContextProvider } from './context/FoodContext';
import { Route, Routes } from 'react-router-dom';
import Cart from './pages/Cart/Cart';
import { CartContextProvider } from './context/CartContext';


function App() {

  return (
    <div className="wrapper">
      <CartContextProvider>
      <FoodContextProvider>
    <NavBar/> 
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/cart" element={<Cart/>}/>
      </Routes>
    </FoodContextProvider>
    </CartContextProvider>
    </div>
  )
}

export default App
