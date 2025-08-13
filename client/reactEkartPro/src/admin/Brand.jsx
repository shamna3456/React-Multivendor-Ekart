import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { toast } from 'react-toastify';
import AddBrand from './AddBrand';


function Brand() {


  return (
    <>
      <h1 className='text-center text-primary mt-4'>
        <u><i>Brand</i></u>
      </h1>

      <Container>
        <Row className='mt-5'>
          <Col sm={2}>
            <AddBrand/>
          </Col>

          <Col sm={10}>
           
              <table className='table table-bordered'>
                <thead>
                  <tr className='bg-secondary text-light'>
                    <th>BRAND NAME</th>
                    <th>IMAGE</th>
                    <th>ACTIONS</th>
                    
                  </tr>
                </thead>
                <tbody>
                
                
                </tbody>
              </table>
           
            
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Brand
