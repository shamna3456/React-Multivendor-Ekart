import React from 'react'
import { Link } from 'react-router-dom'

function FirstPage() {
  return (
    <>
    <div style={{height:"150px"}}></div>
    <div className='d-flex justify-content-center align-items-center'>
        <div className='d-flex align-items-center justify-content-center w-75 bg-dark border  border-light'>
        
        <div className=' text-light mt-5'>
            <h1>MULTI-VENDOR ECOMMERCE</h1>
            <div className='d-flex justify-content-center mt-5'>
            <i className="fa-solid fa-store fa-2xl mt-5"  style={{fontSize:"100px"}} />
            </div>
             <div className='d-flex justify-content-center mt-5'>
            <Link to='home' className='btn text-light  mt-5 border border-light mb-5'>Get Started<i className="fa-solid fa-cart-shopping fa-lg ms-2" /></Link>
            </div>
        </div>
    </div>
    </div>
    </>
    
  )
}

export default FirstPage