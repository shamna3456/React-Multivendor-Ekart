import React, { useEffect } from 'react'
import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import Button from 'react-bootstrap/esm/Button';
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { getEditVendorPro, getVendorProduct, updateVendorPro } from '../api/fetchApi';
import { toast } from 'react-toastify';

function UpdatePro({id}) {
    console.log(id);
     const header={
      "Authorization":`token ${sessionStorage.getItem("token")}`,
        
    }
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

const [prod,setProd]=useState({})

  useEffect(()=>{
    getEditVendorPro(id,header).then((res)=>{
        setProd(res.data)
    })
  },[])
  const formSubmit=()=>{
    const form = new FormData();
    form.append("product_name", prod.product_name);
    form.append("description", prod.description);
    form.append("price", prod.price);
    form.append("stock", prod.stock);
    form.append("gender", prod.gender);
    form.append("brand", prod.brand);
    if (prod.image1 instanceof File) {
    form.append("image1", prod.image1);
  }

  if (prod.image2 instanceof File) {
    form.append("image2", prod.image2);
  }
    form.append("size", prod.size);
   
    updateVendorPro(id,form,header).then(()=>{
        toast("Product Updated",{position:"bottom-center",type:"success"})
    })
  }
  return (
    <div>
        <Button className='btn btn-warning me-2' onClick={handleShow}>Update</Button>
        <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Modal title</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form >
                  <FloatingLabel controlId="productName" label="Product Name" className="mb-3">
                    <Form.Control
                      type="text"
                      value={prod.product_name}
                      onChange={(e) => setProd({ ...prod, product_name: e.target.value })}
                    />
                  </FloatingLabel>
          
                  <FloatingLabel controlId="description" label="Description" className="mb-3">
                    <Form.Control
                      type="text"
                      value={prod.description}
                      onChange={(e) => setProd({ ...prod, description: e.target.value })}
                    />
                  </FloatingLabel>
                  <FloatingLabel controlId="size" label="Size" className="mb-3">
                    <Form.Control
                      type="text"
                      value={prod.size}
                      onChange={(e) => setProd({ ...prod, size: e.target.value })}
                    />
                  </FloatingLabel>
          
                  <Form.Label>Product Image 1</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    className="mb-3"
                    onChange={(e) => setProd({ ...prod, image1: e.target.files[0] })}
                  />
          
                  <Form.Label>Product Image 2</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    className="mb-3"
                    onChange={(e) => setProd({ ...prod, image2: e.target.files[0] })}
                  />
          
                  <FloatingLabel controlId="brand" label="Brand" className="mb-3">
                    <Form.Control
                      type="text"
                      value={prod.brand}
                      onChange={(e) => setProd({ ...prod, brand: e.target.value })}
                    />
                  </FloatingLabel>
          
                  <FloatingLabel controlId="price" label="Price" className="mb-3">
                    <Form.Control
                      type="number"
                      value={prod.price}
                      onChange={(e) => setProd({ ...prod, price: e.target.value })}
                    />
                  </FloatingLabel>
          
                  <FloatingLabel controlId="gender" label="Gender" className="mb-3">
                    <Form.Select
                      value={prod.gender}
                      onChange={(e) => setProd({ ...prod, gender: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </Form.Select>
                  </FloatingLabel>
          
                  <FloatingLabel controlId="stock" label="Stock" className="mb-3">
                    <Form.Control
                      type="number"
                      value={prod.stock}
                      onChange={(e) => setProd({ ...prod, stock: e.target.value })}
                    />
                  </FloatingLabel>
          
                  <div className="d-flex justify-content-center">
                    {/* <button className="btn btn-warning w-50" type="submit">
                      Add Product
                    </button> */}
                  </div>
                </form>
        </Modal.Body>
        <Modal.Footer>
          <div className='d-flex justify-content-center align-items-center'>
            <Button className="btn btn-secondary me-2" onClick={handleClose}>
            Close
          </Button>
         <button className="btn btn-warning " type="submit" onClick={()=>formSubmit()}>
                      Add Product
                    </button>
          </div>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default UpdatePro