import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Header from './Header';
import Footer from './Footer';
import { deleteCartItem, getCart, getDetailofProduct ,UpdateCartQuantity} from '../api/fetchApi';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


function ViewCart() {
  const navigate=useNavigate()


    const[cart,setCart]=useState([])
    console.log(cart);
    const header={
        "Authorization":`token ${sessionStorage.getItem("token")}`,
        "Content-Type":"application/json"
    }
    
    useEffect(()=>{
        getCart(header).then((res)=>{
            setCart(res.data)
        })
    },[])

    const updateQuantity = (cartId, newQty, stock) => {
  if (newQty < 1) {
    toast("Quantity cannot be less than 1", { type: "warning" });
    return;
  }
 if (newQty > stock) {
    toast("Quantity cannot exceed available stock", { type: "warning" });
    return;
  }
 

  const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };

  const data = { quantity: newQty };

  UpdateCartQuantity(cartId, data, header)
    .then(() => {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === cartId ? { ...item, quantity: newQty } : item
        )
      );
    })
    .catch(() => {
      toast("Failed to update quantity", { type: "error" });
    });
};

// delete cart item
      const delproduct=(id)=>{
        deleteCartItem(id,header).then(()=>{
          toast("Product Removed from Cart",{type:"success",position:"bottom-center"})
        })
      }


      const handlePlaceOrder = () => {
    const confirm = window.confirm("Only Cash on Delivery is available. Do you want to continue?");
    if (confirm) {
      navigate('/order', { state: { cartItems:cart } });
    }
  };



  return (
    <div>
        <Header/>
        <div>
         
           <div className='container mt-5'>
  <Row>
    {/* Summary Section */}
    <Col sm="3">
      <Card className="mb-4 p-3 shadow">
        <h5>ORDER NOW</h5>
        <hr />
        <p><b>Total Number of Product: </b>{cart.length}</p>
        <p><strong>Total Quantity:</strong> {cart.reduce((acc, item) => acc + item.quantity, 0)}</p>
        <p>
          <strong>Total Price:</strong>
          <span className='border border-1 border-secondary text-secondary p-1 ' style={{borderRadius:"5px"}}> ₹ &nbsp;
          {cart.reduce((acc, item) => acc + item.quantity * parseFloat(item.product.price), 0).toFixed(2)}</span>
        </p>
        <Button variant="warning" className='w-100' onClick={()=>handlePlaceOrder()}>Place Order</Button>
      </Card>
    </Col>

    {/* Product List Section */}
    <Col sm="9">
      <Row>
        {
          cart.length > 0 ? cart.map((prod) => (
            <Col sm="4" key={prod.id}>
              <Card className='mb-4 shadow'>
                <Card.Img variant="top" src={`http://127.0.0.1:8000${prod.product?.image1}`} style={{ height: "250px" }} />
                <Card.Body>
                  <Card.Title className='text-center text-danger'>{prod.product.product_name}</Card.Title>
                  <Card.Text>
                    <div className='mb-2'>
                      Quantity: {prod.quantity}
                      <button
                        onClick={() => updateQuantity(prod.id, prod.quantity + 1, prod.product.stock)}
                        disabled={prod.quantity >= prod.product.stock}
                        className='btn btn-sm btn-primary mx-2'
                      >+</button>
                      <button
                        onClick={() => updateQuantity(prod.id, prod.quantity - 1, prod.product.stock)}
                        disabled={prod.quantity <= 1}
                        className='btn btn-sm btn-danger'
                      >-</button>
                    </div>
                    <p>Price: ₹{prod.product.price}</p>
                    <p>Total: ₹{(prod.quantity * prod.product.price).toFixed(2)}</p>
                  </Card.Text>
                  <Button variant="secondary" className='w-100' onClick={() => delproduct(`${prod.id}`)}>Remove</Button>
                </Card.Body>
              </Card>
            </Col>
          )) : <h4 className="text-center mt-5">No Product in Cart</h4>
        }
      </Row>
    </Col>
  </Row>
</div>

        </div>
        <Footer/>
        </div>
  )
}

export default ViewCart