import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { toast } from 'react-toastify';
import { addCarosel } from '../api/fetchApi';

function AddCarosel() {
        const [show, setShow] = useState(false);
    
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);

      const [img,setImg]=useState({
        image:""
      })
      const header={
        "Content-Type":'multipart/form-data'
      }
      const formSubmit=()=>{
        const{image}=img
        if(!image){
            toast("Add an Image",{type:"error",position:"top-center"})
        }
        else{
            const carosel=new FormData
            carosel.append("image",img.image)
            addCarosel(carosel,header)
            toast("Carosel Added!!!",{type:"success",position:"top-center"})
            handleClose()
        }
      }
  return (
    <div>
         <Button variant="warning" onClick={handleShow}>
                Add Carosel
            </Button>
            <Modal show={show} onHide={handleClose} animation={false}>
                <Modal.Header closeButton>
                  <Modal.Title></Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <FloatingLabel controlId="floatingcarosel"label="Carosel Image"className="mb-3">
                    <Form.Control type="file" placeholder="Carosel" onChange={(e)=>{setImg({...img,image:e.target.files[0]})}}/>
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

export default AddCarosel