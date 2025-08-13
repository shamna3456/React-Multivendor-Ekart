import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { toast } from 'react-toastify';
import { addSubCategory } from '../api/fetchApi';
function AddSubcategory({id}) {
    console.log(id);
    const[sub,setSub]=useState({}) 
    const formSubmit=()=>{
        const header={
            "Content-Type":"multipart/form-data"
        }
        const{name,image}=sub
        if(!name||!image){
            toast("fill the form",{type:"warning",position:"top-center"})
        }
        else{
            const subcat=new FormData
            subcat.append("name",sub.name)
            subcat.append("image",sub.image)
            addSubCategory(id,subcat,header)
            toast("SubCategory Added",{type:"success",position:"top-center"})
            handleClose()
        }
    }
    
    
    const [show, setShow] = useState(false);
    
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
  return (
    <div>
 <Button variant="info" onClick={handleShow}>
        Add
      </Button>
        <Modal show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title>Add Sub-category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <FloatingLabel controlId="floatingcategory"label="Sub Category Name"className="mb-3">
                <Form.Control type="text" placeholder="Category"onChange={(e)=>{setSub({...sub,name:e.target.value})}} />
              </FloatingLabel>
              <FloatingLabel controlId="floatingImage" label="SubCategory Image">
                <Form.Control type="file" placeholder="image" onChange={(e)=>{setSub({...sub,image:e.target.files[0]})}} />
              </FloatingLabel>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="info" onClick={()=>formSubmit()}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default AddSubcategory