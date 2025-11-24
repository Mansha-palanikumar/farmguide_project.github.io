import React from 'react';
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom';
import Header from './components/Header';
import Signup from './Signup/Signup';
import Login from './Login/Login';
import Home from './pages/Home';
import RiceGuide from "./pages/RiceGuide";


function Private({children}){
 const ok=!!localStorage.getItem('farm_user');
 return ok?children:<Navigate to='/login'/>;
}

export default function App(){
 return(
  <Router>
    <Header/>
    <Routes>
      <Route path='/' element={<Navigate to='/login'/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path="/guide/rice" element={<RiceGuide />} />

      <Route path='/home' element={<Private><Home/></Private>} />
    </Routes>
  </Router>
  
 );
}