import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { addCategory } from '../api/fetchApi';
import { toast } from 'react-toastify';
import DashBoard from './DashBoard';

function AddCat() {
    
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

    const[cat,setCat]=useState({
        category_name:"",image:""
    })
    console.log(cat);
    const formSubmit=()=>{
        const{category_name,image}=cat
         const header={
          "Content-Type":"multipart/form-data"
        }
        if(!category_name||!image){
            toast("invalid")
        }

        else{
            const form=new FormData
            form.append("category_name",cat.category_name)
            form.append('image',cat.image)
            addCategory(form,header).then(()=>{
                toast("Category Added !!!",{type:"info",position:"top-center"})
                handleClose()
            })
        }
    }
  return (

    <div>
      
         <Button variant="warning" onClick={handleShow}>
        Add Category
      </Button>
        <Modal show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body><FloatingLabel controlId="floatingcategory"label="Category Name"className="mb-3">
                <Form.Control type="text" placeholder="Category" onChange={(e)=>{setCat({...cat,category_name:e.target.value})}}/>
              </FloatingLabel>
              <FloatingLabel controlId="floatingImage" label="Category Image">
                <Form.Control type="file" placeholder="image" onChange={(e) => setCat({ ...cat, image: e.target.files[0] }) } />
              </FloatingLabel>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={()=>formSubmit()}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default AddCat