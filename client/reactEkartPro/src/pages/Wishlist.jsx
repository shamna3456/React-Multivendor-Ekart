import React, { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import { deleteWishlist, getWishlist } from '../api/fetchApi'
import Col from 'react-bootstrap/esm/Col'
import Row from 'react-bootstrap/esm/Row'
import Container from 'react-bootstrap/esm/Container'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/esm/Button'
import { toast } from 'react-toastify'

function Wishlist() {
    const[wish,setwish]=useState([])
    console.log(wish);
    
    const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };
    useEffect(()=>{
        getWishlist(header).then((res)=>{
            console.log(res.data);
            
            setwish(res.data)

        })
    },[])

    const delWish=(id)=>{
        deleteWishlist(id,header).then(()=>{
            toast("Product Removed from WishList",{type:"warning",position:"bottom-center"})
        })
    }
  return (
    <div>
        <Header/>
        <div>
            <div className='mt-5'>
                <Container>
                    <Row>
                       {
                        wish.length>0?
                        wish.map((list)=>(
                            <Col sm={3}>
                             <Card className='mb-4 shadow'>
                <Card.Img variant="top" src={`http://127.0.0.1:8000${list.product?.image1}`} style={{ height: "250px" }} />
                <Card.Body>
                  <Card.Title className='text-center text-primary'>{list.product.product_name}</Card.Title>
                  <Card.Text>
                    
                      
                    <p>Price: <b>₹{list.product.price}</b></p>
                    <p>Stock: <span className='text-danger'>{list.product.stock}</span></p>
                  </Card.Text>
                  <Button variant="secondary" className='w-100' onClick={()=>delWish(`${list.id}`)}>Remove</Button>
                </Card.Body>
              </Card>
                            </Col>
                        ))
                        :<h4>No Product in WishList</h4>
                       } 
                    </Row>
                </Container>
                </div>    
        </div>
        <Footer/>
    </div>
  )
}

export default Wishlist