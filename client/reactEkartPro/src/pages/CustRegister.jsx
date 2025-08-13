import React, { useState } from 'react';
import Col from 'react-bootstrap/esm/Col';
import Row from 'react-bootstrap/esm/Row';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { toast } from 'react-toastify';
import { addCustomer } from '../api/fetchApi';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function CustRegister() {
  const [cust, setCust] = useState({
    username: '',
    email: '',
    password: '',
    is_staff: ''  // Must be boolean, so set as '' initially and convert to true/false on select
  });

  const nav = useNavigate();

  const formSubmit = () => {
    const { username, email, password, is_staff } = cust;

    if (!username || !email || !password || is_staff === '') {
      toast("Fill all the fields!!!", { type: "warning", position: "top-center" });
    } else {
      addCustomer(cust)
        .then(() => {
          toast("Registered Successfully!!!", { type: "success", position: "top-center" });
          nav('/login');
        })
        .catch((err) => {
          console.log("Error:", err);
          toast("Registration failed!", { type: "error", position: "top-center" });
        });
    }
  };

  return (
    <div>
      <Header />
      <div className='d-flex justify-content-center w-100 mt-5'>
        <div className='w-50 p-5 bg-dark text-white' style={{ borderRadius: "35px" }}>
          <h1 className='text-center text-success fw-bolder fs-1'>Register</h1>

          <FloatingLabel controlId="floatingname" label="Username" className="mb-3 mt-3 text-dark">
            <Form.Control   type="text" placeholder="username" onChange={(e) => setCust({ ...cust, username: e.target.value })} />
          </FloatingLabel>

          <FloatingLabel controlId="floatingemail" label="Email" className="mb-3 text-dark">
            <Form.Control type="email" placeholder="email" onChange={(e) => setCust({ ...cust, email: e.target.value })} />
          </FloatingLabel>

          <FloatingLabel controlId="password" label="Password" className="mb-3 text-dark">
            <Form.Control type="password" placeholder="password" onChange={(e) => setCust({ ...cust, password: e.target.value })} />
          </FloatingLabel>

          <FloatingLabel controlId="floatingSelect" label="Register As" className="mb-3 text-dark">
            <Form.Select
              aria-label="Select user type"
              value={cust.is_staff}
              onChange={(e) =>
                setCust({ ...cust, is_staff: e.target.value === "true" })
              }
            >
              <option value="">Select</option>
              <option value="false">Customer</option>
              <option value="true">Seller</option>
            </Form.Select>
          </FloatingLabel>

          <div className='d-flex justify-content-center'>
            <button className='btn btn-success' onClick={formSubmit}>Register</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default CustRegister;
