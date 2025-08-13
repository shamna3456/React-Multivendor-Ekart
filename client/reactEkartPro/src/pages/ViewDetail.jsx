import React, { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { addWishlist, getDetailofProduct,checkWishlist } from '../api/fetchApi';
import { useNavigate, useParams } from 'react-router-dom';
import AddCart from './AddCart'
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';
import { toast } from 'react-toastify';

function ViewDetail() {
  const nav=useNavigate()
    const{id}=useParams()
    // console.log(id);
     const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };
    const [inWishlist, setInWishlist] = useState(false);

    const[prod,setPro]=useState({})
    console.log(prod);
    
    useEffect(()=>{
        getDetailofProduct(id).then((res)=>{
            // console.log(res.data);
            
            setPro(res.data)
        })
        if (sessionStorage.getItem("token")) {
    checkWishlist(id, header).then((res) => {
      setInWishlist(res.data.in_wishlist);
    });
  }
    },[])
   
    const formSubmit = () => {
  if (!sessionStorage.getItem("token")) {
    nav('/home');
  } else {
    if (inWishlist) {
      toast("Product already in wishlist", { type: "warning",position:"bottom-center" });
    } else {
      addWishlist(id, header).then(() => {
        toast("Product Added to WishList", { position: "bottom-center", type: "success" });
        setInWishlist(true); // Update state
      });
    }
  }
};

  return (
    <div>
        <Header/>
        <div className='d-flex justify-content-center mt-5 mb-5'>
           <div >
                      <Row>
                        <Col sm="5">
                        <img src={prod.image1} style={{border:"3px solid black",marginBottom:"10px"}} alt="" />
                        <div className="d-flex align-items-center justify-content-between">
  <AddCart id={prod.id} />

   <button 
  className={`btn ${inWishlist ? 'btn-secondary' : 'btn-warning'} ms-2`}
  onClick={() => formSubmit()}
  
>
  <i className="fa-solid fa-heart-circle-plus fa-lg me-2" />
  {inWishlist ? "In Wishlist" : "Add To WishList"}
</button>

</div>

                        </Col>
                        <Col sm="2">
                        </Col>
                        <Col sm="">
                        <h2 className='text-primary text-decoration-underline'>{prod.product_name}</h2>
                        <h5>Category:<i>{prod.sub_category?.name}</i></h5>
                        <p>description:{prod.description}</p>
                        <p>Price: $ <span className='text-danger'>{prod.price}</span></p>
                        {
                          prod.stock>0?
                        <p> Stock:<span style={{color:"green",fontWeight:"bold"}}>{prod.stock}</span></p>
                        :<p className='text-danger'>Out of Stock</p>
                        }



                        </Col>
                      </Row>
                    </div>
             {/* <Card style={{ width: '18rem' }} className='mt-5 border border-5 border-dark shadow'>
      <Card.Img variant="top" src={prod.image1} style={{height:"250px"}}/>
      <Card.Body>
        <Card.Title className='text-center'>{prod.product_name}</Card.Title>
        <p className='text-center'>{prod.sub_category?.name}</p> <hr />
        <Card.Text>
         <p className='mb-1'>Category:<b> {prod.sub_category?.category?.category_name}</b></p> <br />
         <p className='mb-1'>$ <span className='text-danger'><i>{prod.price}</i></span></p> <br />
         <p >Stock:{prod.stock}</p>

        </Card.Text>
        <AddCart id={prod.id}/>
      </Card.Body>
    </Card> */}
        </div>
        <Footer/>
    </div>
  )
}

export default ViewDetail