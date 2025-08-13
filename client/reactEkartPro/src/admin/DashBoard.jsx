import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function DashBoard() {

  

  return (
    <Container fluid>
      <Row>
        {/* Sidebar */}
        <Col md={3} className="bg-light vh-100 p-4 shadow-sm">
          <img src="./header.png" alt=""  style={{height:"70px",width:"140px",marginBottom:"15px"}}/>
          <h2 className='text-center mb-4'>Admin Panel</h2>
          <ul className="list-unstyled">
            <hr/>
            <li className="mb-3">
              <Link to="cate" className="btn btn-outline-primary w-100">Category</Link>
            </li>
            <hr/>
            <li className="mb-3">
              <Link to="subcate" className="btn btn-outline-success w-100">Sub Category</Link>
            </li><hr/>
            <li className="mb-3">
              <Link to="brand" className="btn btn-outline-info w-100">Brand</Link>
            </li><hr/>
            <li className="mb-3">
              <Link to="adm_product" className="btn btn-outline-warning w-100">Products</Link>
            </li><hr/>
            <li className="mb-3">
              <Link to="adm_order" className="btn btn-outline-dark w-100">Orders</Link>
            </li><hr/>
            <li className="mb-3">
              <Link to="view_vendor" className="btn btn-outline-danger w-100">Vendors</Link>
            </li><hr/>
            <li className="mb-3">
              <Link to="carosel" className="btn btn-outline-secondary w-100">carousel</Link>
            </li><hr/>
          </ul>
        </Col>

        {/* Dynamic Content Area */}
        <Col md={9} className="bg-white vh-100 overflow-auto p-4">
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
}

export default DashBoard;
