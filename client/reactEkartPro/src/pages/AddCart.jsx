import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { addtoCart,getDetailofProduct } from '../api/fetchApi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function AddCart({id}) {

  const nav=useNavigate()
  const[cart,setCart]=useState({
    quantity:""
  })
  // console.log(cart);

  const header={
      "Authorization":`token ${sessionStorage.getItem("token")}`,
      "Content-Type":"application/json"
    }
  const formSubmit=()=>{
   
    const{quantity}=cart
    getDetailofProduct(id).then((res)=>{
      console.log(res.data.stock);
      

    if(!quantity||quantity<=0){
      toast("Enter a valid quantity",{autoClose:false,closeButton:true,position:"top-center"})
    }
      else if(Number(quantity)>Number(`${res.data.stock}`)){
      toast("Quantity Greater than available stock ",{type:"warning",position:"top-center"})
    }
      else{
            addtoCart(id,cart,header).then((res)=>{
              console.log(res.data);
              toast(`${res.data.product_name} added to Cart`,{type:"info",position:"top-center"})
              handleClose()

    })
   }
    })

  }
  
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false)
    
  const handleShow = () => {
    if(!(sessionStorage.getItem("token"))){
      toast("Login First !!!",{autoClose:false,closeButton:true,type:"warning",position:"top-center"})
      nav('/home')
    }
    else{
      setShow(true)
    }
  }
  return (
    <div>
        <Button variant="danger" onClick={handleShow}>
        Add to Cart
      </Button>

      <Modal show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <FloatingLabel  controlId="floatingInput"  label="Quantity" className="mb-3" >
        <Form.Control type="number" placeholder="Quantity" min="1" onChange={(e)=>{setCart({...cart,quantity:e.target.value})}} />
      </FloatingLabel>
      
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="warning" onClick={()=>formSubmit()}>
            Add to Cart
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default AddCart