import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
function AddPro() {
     const [show, setShow] = useState(false);
    
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
  return (
    <div>
         <Button variant="warning" onClick={handleShow}>
        Add
      </Button>
        <Modal show={show} onHide={handleClose} centered size="md" backdrop="static" animation={true}>
  <Modal.Header closeButton style={{ backgroundColor: '#f8f9fa' }}>
    <Modal.Title style={{ fontWeight: 'bold', color: '#333' }}>Add Product</Modal.Title>
  </Modal.Header>

  <Modal.Body className="px-4 py-3" style={{ backgroundColor: '#fff' }}>
    <FloatingLabel controlId="floatingCategory" label="Product Name" className="mb-3">
      <Form.Control type="text"placeholder="Product Name"className="shadow-sm"style={{ borderRadius: '10px' }}/>
    </FloatingLabel>

<Form.Label >Product Image:</Form.Label>     

 <Form.Control type="file" placeholder="Product Image"className="shadow-sm mb-3"style={{ borderRadius: '10px', padding: '8px' }} />
  <FloatingLabel controlId="floatingbrand" label="Product Brand" className="mb-3">
  <Form.Control type="text"placeholder="Product Brand"className="shadow-sm"style={{ borderRadius: '10px' }}/>
  </FloatingLabel>
   <FloatingLabel controlId="floatingprice" label="Product Price" className="mb-3">
      <Form.Control type="number" placeholder="Product Price"className="shadow-sm"style={{ borderRadius: '10px' }}/>
    </FloatingLabel>
    <FloatingLabel controlId="floatingSelect" label="Gender" className="mb-3">
      <Form.Select aria-label="Floating label select example">
        
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </Form.Select>
    </FloatingLabel>
     <FloatingLabel controlId="floatingStoke" label="Product Stoke" className="mb-3">
      <Form.Control type="text"placeholder="Product Stoke"className="shadow-sm"style={{ borderRadius: '10px' }}/>
    </FloatingLabel>

  </Modal.Body>

  <Modal.Footer style={{ backgroundColor: '#f8f9fa' }}>
    <Button variant="outline-secondary" onClick={handleClose}>
      Close
    </Button>
    <Button variant="success">
      Add
    </Button>
  </Modal.Footer>
</Modal>

    </div>
  )
}

export default AddPro