import React, { useEffect ,useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carousel from 'react-bootstrap/Carousel';
import { getCarosel,getProduct } from '../api/fetchApi';
import { useParams } from 'react-router-dom';

function Subcategorylist() {
    const {id}=useParams()
    
    const [products, setProducts] = useState([]);

    const[carosel,setcarosel]=useState([])
    
    useEffect(()=>{
        getProduct().then((res) => {
    const filtered = res.data.filter(prod => prod.sub_category?.id == id);
    setProducts(filtered);
  });
         getCarosel().then((res)=>{
                setcarosel(res.data)
            })
    },[])
  return (
    <div>
        <Header/>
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

              <Container className="my-4">
  <Row className="justify-content-center">
    {products.length > 0 ? (
      products.map((pro) => (
        <Col key={pro.id} md={4} className="mb-4">
          <div className="card shadow">
            <img src={pro.image1} alt={pro.product_name} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} />
            <div className="card-body">
              <h5 className="card-title">{pro.product_name}</h5>
              <p className="card-text text-secondary">Price: ₹{pro.price}</p>
              <p className="card-text"><small className="text-muted">Subcategory: {pro.sub_category?.name}</small></p>
              <a href={`/detail/${pro.id}`} className="btn btn-warning">View Product</a>
            </div>
          </div>
        </Col>
      ))
    ) : (
      <h5 className="text-center text-danger">No products in this subcategory.</h5>
    )}
  </Row>
</Container>

            
        <Footer/>
    </div>
  )
}

export default Subcategorylist