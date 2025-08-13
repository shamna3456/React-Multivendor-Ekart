
import Header from './Header'
import Footer from './Footer'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carousel from 'react-bootstrap/Carousel';
// import ExampleCarouselImage from 'components/ExampleCarouselImage';
import { useEffect } from 'react';
import { useState } from 'react';
import { getAllVendorProducts, getCarosel, getCategory, getProduct} from '../api/fetchApi';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
function Home() {
  const [category,setCategory]=useState([])
const[carosel,setcarosel]=useState([])
const[prod,setpro]=useState([])
const[vent,setvent]=useState({})
console.log(vent);


  useEffect(()=>{
    getCategory().then((res)=>{
      setCategory(res.data)
      console.log(res.data);
    getCarosel().then((res)=>{
        setcarosel(res.data)
    })
    getAllVendorProducts().then((res)=>{
      console.log(res.data);
      
      setvent(res.data)
    })
      
    })
      getProduct().then((res) => {
  const shuffled = [...res.data]; 
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  setpro(shuffled);
});

  },[])

  return (
    <div >
            <Header />
            
      <div className='mt-5 p-2'>
         <Container>
      <Row>
        {
          category.length>0?
          category.slice(0, 17).map((cat,index)=>(
             <Col key={index} className="mb-4 text-center">
            <Link to={`/items/${cat.id}`}> <img src={cat.image} alt="" style={{height:"150px",width:"150px"}} className='border border-5 border-secondary'/><br /></Link>
             {cat.category_name}
             </Col>
          ))
          :<h4>No category listed</h4>
        }
       
        
      </Row>
    </Container>
      </div>

      <Carousel>
       
        {
          carosel.length>0?
          carosel.map((slide)=>(
      <Carousel.Item interval={1000}>
            
        <img
                  className="d-block w-100"
                  src={slide.image}
                  
                  style={{ height: '300px', objectFit: 'cover' }}
                />
         <Carousel.Caption>
          
          <p>{slide.description}</p>
        </Carousel.Caption>
         </Carousel.Item>
    
          ))
          : <img src="/header.png" style={{ height: '300px', objectFit: 'cover' }} />
        }
       
      
      </Carousel>
    

    <div>
      <Row className='container ms-5'>
        {
          prod.length>0?
          prod.map((pro)=>(
              <Col>
           <Card style={{ width: '21rem' }} className='mt-5  product-card ms-5'>

                                        <Card.Img
                                            variant="top"
                                            src={pro.image1}
                                            height="200px"
                                            width="200px"
                                            className="product-image"
                                        />
                                        <Card.Body className="">
                                            <Card.Title className="text-warning">{pro.product_name}</Card.Title>
                                            <Card.Text>
                                                <small className='text-dark'>Subcategory: {pro.sub_category?.name}</small><br />
                                                <strong className='text-danger'>$ {pro.price}</strong><br />
                                                
                                            </Card.Text>
                                                <div>
                                            <Link to={`/detail/${pro.id}`} className='btn btn-warning'>View Product</Link>
                                                </div>
                                        </Card.Body>
                                    </Card>
        </Col>
          ))
          :<h4>No Products</h4>
        }
        
      </Row>
    </div>
    
    {/* <div>
      <Row className='container ms-5'>
        {
          vent.length>0?
          vent.map((pro)=>(
              <Col>
           <Card style={{ width: '21rem' }} className='mt-5  product-card ms-5'>

                                        <Card.Img
                                            variant="top"
                                            src={pro.image1}
                                            height="200px"
                                            width="200px"
                                            className="product-image"
                                        />
                                        <Card.Body className="">
                                            <Card.Title className="text-warning">{pro.product_name}</Card.Title>
                                            <Card.Text>
                                                <small className='text-dark'> {pro.description}</small><br />
                                                <strong className='text-danger'>$ {pro.price}</strong><br />
                                                
                                            </Card.Text>
                                                <div>
                                            <Link to={`/venprodetail/${pro.id}`} className='btn btn-warning'>View Product</Link>
                                                </div>
                                        </Card.Body>
                                    </Card>
        </Col>
          ))
          :<h4>No Products</h4>
        }
        
      </Row>
    </div> */}
    <div>
     <Carousel style={{ maxHeight: '350px', overflow: 'hidden',backgroundColor:"white" }} className='mt-5 mb-5 p-4'>
  {vent.length > 0 ? (
    vent.map((pro) => (
      <Carousel.Item key={pro.id} interval={1000}>
        <img
          className="d-block w-100"
          src={pro.image1}
          alt="Product"
          style={{
            height: '300px',
            objectFit: 'contain',
            objectPosition: 'center',
            
          }}
        />
        <Carousel.Caption>
          <p>{pro.description}</p>
          <div>
            <Link to={`/venprodetail/${pro.id}`} className="btn btn-warning mt-5">
              View Product
            </Link>
          </div>
        </Carousel.Caption>
      </Carousel.Item>
    ))
  ) : (
    <img src="/header.png" style={{ height: '250px', objectFit: 'contain' }} />
  )}
</Carousel>

    
    </div>
    
<Footer/>
 
    </div>



  )
}

export default Home