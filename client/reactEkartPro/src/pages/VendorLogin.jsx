import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Header from './Header';
import Footer from './Footer';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import {  loginCustomer } from '../api/fetchApi';

function VendorLogin() {
  const nav=useNavigate()
    const[log,setLog]=useState({})
    const formSubmit=()=>{
      const{username,password}=log
      if(!username||!password){
        toast("Fill the Fields !!!",{type:"warning",position:"top-center"})
      }
      else{
        loginCustomer(log).then((res)=>{
          console.log(res.data.token);
          
          sessionStorage.setItem("token",res.data.token)
          sessionStorage.setItem("username", log.username);
          nav('/dashvendor')
          toast(`${log.username} Welcome to SNAPNOW`,{type:"success",position:"top-center"})
        })
      }
    }
    
  return (
    <div>
      <Header/>
    <div  className='d-flex justify-content-center w-100 mt-5'>
        <div className='w-50 p-5 shadow bg-dark' style={{borderRadius:"35px"}}>
          <h1 className='text-center text-info'>Login</h1>
            <FloatingLabel controlId="floatingname"  label="Username" className="mb-3 mt-3" >
        <Form.Control type="text" placeholder="username" onChange={(e)=>{setLog({...log,username:e.target.value})}}/>
      </FloatingLabel>
      <FloatingLabel controlId="floatingemail" label="Password">
        <Form.Control type="Password" placeholder="password" onChange={(e)=>{setLog({...log,password:e.target.value})}}/>
      </FloatingLabel>
        <div className='d-flex justify-content-center mt-5'>
            <button className='btn btn-info w-50' onClick={()=>formSubmit()}>Login</button>
        </div>
        <div className='d-flex justify-content-center mt-5'>
          <Link to={'/register'} >New user ?  Register Here . </Link >
        </div>
        </div>
    </div>
    <Footer/>
    </div>
  )
}

export default VendorLogin