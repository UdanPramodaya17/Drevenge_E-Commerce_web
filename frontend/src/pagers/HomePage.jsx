// import React from 'react'
// import Header from '../components/header'
// import LoginPage from './LoginPage'
// import { Route, Routes } from 'react-router-dom'
// import ProductOverView from './ProductOverView'
// import Products from './Products'
// import ShipingPage from './ShipingPage'
// import Cart from './Cart'
// import OrderPage from './OrderPage'

// const HomePage = () => {
//   return (
//     <div className='min-h-screen w-full flex flex-col bg-gray-50'>
//       <Header />
//       <div className='flex-1 w-full overflow-y-auto pt-16 p-2 '>
//         <Routes>
//          <Route path="/" element = {<h1>Home Page</h1> }/>
//          <Route path="/login" element = {<LoginPage/>} />
//          <Route path='/products' element= {<Products/>}/>
//          <Route path='/cart' element= {<Cart/>}/>
//          <Route path="/productInfo/:id" element = {<ProductOverView/> }/>
//          <Route path='/shipping' element= {<ShipingPage/>}/>
//          <Route path='/orders' element= {<OrderPage/>}/>
//          </Routes>
//       </div>

 

    



//     </div>
//   )
// }

// export default HomePage


import React from 'react';
import Header from '../components/header';
import LoginPage from './LoginPage';
import { Route, Routes } from 'react-router-dom';
import ProductOverView from './ProductOverView';
import Products from './Products';
import ShipingPage from './ShipingPage';
import Cart from './Cart';
import OrderPage from './OrderPage';
import Home from './Home'; // 1. Import the new Home file
import About from './About';
import Contact from './Contact';
import Footer from '../components/Footer';
import Privacy from './Privacy';
import Terms from './Terms';
import Cookies from './Cookies';



const HomePage = () => {
  return (
    <div className='min-h-screen w-full flex flex-col bg-gray-50'>
      <Header />
      
      {/* 2. Changed: Removed 'p-2' so the Home page can be full width */}
      <div className='flex-1 w-full overflow-y-auto pt-20'>
        <Routes>
          {/* 3. Changed: Use the Home component instead of <h1> */}
          <Route path="/" element={<Home />} />
          
          <Route path="/login" element={<LoginPage />} />
          <Route path='/products' element={<Products />} />
          <Route path='/cart' element={<Cart />} />
          <Route path="/productInfo/:id" element={<ProductOverView />} />
          <Route path='/shipping' element={<ShipingPage />} />
          <Route path='/orders' element={<OrderPage />} />
          <Route path = '/about' element={< About/>}/>
          <Route path = '/contact' element={<Contact/>}/>
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          
        </Routes>
      </div>
      {/* 2. Add Footer Here (at the bottom of the flex column) */}
        <Footer />
    </div>
  );
};

export default HomePage;