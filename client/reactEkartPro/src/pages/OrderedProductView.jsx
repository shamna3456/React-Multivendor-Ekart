import React, { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import { deleteOrder, getOrders } from '../api/fetchApi'
import Container from 'react-bootstrap/esm/Container'
import Card from 'react-bootstrap/Card'
import { toast } from 'react-toastify'

function OrderedProductView() {
  const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };
  
  const [order, setOrder] = useState([]);

  useEffect(() => {
    getOrders(header).then((res) => {
      console.log(res.data);
      setOrder(res.data);
    });
  }, []);
 
  const delOrder=(id)=>{
        deleteOrder(id,header).then((res)=>{
            toast("Order Cancelled !!!",{type:"info",position:"top-center"})
        })
  }
  return (
    <div>
      <Header />
      <Container className="mt-5 mb-5">
        {order.length > 0 ? order.map((item, index) => (
          <Card className="mb-4 shadow" key={index}>
            <Row className="align-items-center">
              <Col sm={3}>
                <img
                  src={`http://127.0.0.1:8000${item.product.product.image1}`}
                  alt="product"
style={{
    width: "100%",
    height: "auto",      // Let height auto-adjust to image
    maxHeight: "200px",  // Optional: limit height if images are too big
    objectFit: "contain", // Prevent cropping
    padding: "5px"
  }}                />
              </Col>
              <Col sm={5}>
                <h5 className="text-danger">{item.product.product.product_name}</h5>
                <p><strong>Price:</strong> ₹{item.product.product.price}</p>
                <p><strong>Quantity:</strong> {item.quantity}</p>
                <p><strong>Payment:</strong> {item.payment}</p>
                <p><strong>Delivery Status:</strong> {item.status}</p>
                <p><strong>Delivery Date:</strong> {item.delivery_date}</p>
              </Col>
                <Col>
                    <button className='btn btn-secondary'onClick={()=>delOrder(`${item.id}`)}><i className="fa-solid fa-xmark fa-lg" style={{color: "#db0a0a",}} />Cancel Order</button>
                </Col>
            </Row>
          </Card>
        )) : <h4 className="text-center">No Products Ordered</h4>}
      </Container>
      <Footer />
    </div>
  );
}

export default OrderedProductView;
