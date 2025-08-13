import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='p-3 bg-light'>
         <footer className="bg-dark text-light pt-4 pb-2 mt-5">
      <div className="container text-center text-md-start">
        <div className="row">

          {/* About */}
          <div className="col-md-4 mb-3">
            <h5 className="text-uppercase">About Us</h5>
            <p>
              Multi-Vendor eCommerce platform to connect buyers and sellers across categories.
            </p>
          </div>

          {/* Useful Links */}
          <div className="col-md-4 mb-3">
            <h5 className="text-uppercase">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/home" className="text-light text-decoration-none">Home</Link></li>
              <li><Link to="/products" className="text-light text-decoration-none">Products</Link></li>
              <li><Link to="/vendors" className="text-light text-decoration-none">Vendors</Link></li>
              <li><Link to="/contact" className="text-light text-decoration-none">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-3">
            <h5 className="text-uppercase">Contact</h5>
            <p><i className="fa-solid fa-envelope me-2" /> support@ekart.com</p>
            <p><i className="fa-solid fa-phone me-2" /> +91 98679XXXXX</p>
            <p><i className="fa-solid fa-location-dot me-2" /> Kozhikode, Kerala, India</p>
          </div>
        </div>
        <hr className="bg-light" />
        <div className="text-center">
          &copy; {new Date().getFullYear()} eKart | All rights reserved.
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer