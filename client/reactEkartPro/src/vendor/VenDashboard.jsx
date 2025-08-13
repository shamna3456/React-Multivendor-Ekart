import React, { useEffect , useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import { getVendors } from '../api/fetchApi';

function DashBoard() {
  const [vendorStatus, setVendorStatus] = useState("pending");

  useEffect(() => {
  const header = {
    Authorization: `Token ${sessionStorage.getItem("token")}`,
  };
  getVendors(header)
    .then((res) => {
      // Assuming only one vendor per user
      if (res.data.length > 0) {
        setVendorStatus(res.data[0].status); // "pending" or "approved"
      }
    })
    .catch((err) => {
      console.error("Failed to fetch vendors", err);
    });
}, []);
  return (
    <Container fluid>
      <Row>
        {/* Sidebar */}
        <Col md={3} className="bg-light vh-100 p-4 shadow-sm">
          <img src="./header.png" alt="Logo" style={{ height: "70px", width: "140px", marginBottom: "15px" }} />
          <h2 className='text-center mb-4'>Become a Seller</h2>
          <ul className="list-unstyled">
            <hr />
            {vendorStatus === "approved" ? (
  <li className="mb-3">
    <Link to="addpro" className="btn btn-outline-primary w-100">Add Product</Link>
  </li>
) : (
  <li className="mb-3 text-danger text-center">
    <span className="fw-bold">Waiting for admin approval</span>
  </li>
)}
            <hr />
             {vendorStatus === "approved" ? (
  <li className="mb-3">
    <Link to="viewPro" className="btn btn-outline-primary w-100">View Product</Link>
  </li>
) : (
  <li className="mb-3 text-secondary text-center">
    <span className="fw-bold">Waiting for admin approval</span>
  </li>
)}
            <hr />
            <li className="mb-3">
              <Link to="viewProfile" className="btn btn-outline-info w-100">Profile</Link>
            </li>
            <hr />
            <li className="mb-3">
              <Link to="editprofile" className="btn btn-outline-warning w-100">Edit Profile</Link>
            </li>
            <hr />
            <li className="mb-3">
              <Link to="" className="btn btn-outline-dark w-100">Orders</Link>
            </li>
            <hr />
           
          </ul>
        </Col>

        {/* Content Area */}
        <Col md={9} className="bg-white vh-100 overflow-auto p-4">
          {/* Horizontal Navbar inside content area */}
          <Navbar bg="light" expand="lg" className="mb-4 shadow-sm rounded">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/dashvendor">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="venreg">Product Register</Nav.Link>
              
            </Nav>
          </Navbar>

          {/* Dynamic content based on route */}
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
}

export default DashBoard;
