import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from './Header';
import { getProduct, getSubCategory } from '../api/fetchApi';
import { useParams } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import './ListItems.css'; // ✅ Import CSS file (create this)

function ListItems() {
    const [sub, setSub] = useState([]);
    const [pro, setPro] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        getSubCategory().then((res) => {
            const filtered_item = res.data.filter((item => item.category.id.toString() === id));
            setSub(filtered_item);
        });

        getProduct().then((res) => {
            const filteredProducts = res.data.filter((item) => {
                return item.category?.toString() === id;

   
            });
                const shuffled = [...filteredProducts].sort(() => Math.random() - 0.5);

             setPro(shuffled);
            // setPro(filteredProducts);
        });
    }, [id]);

    return (
        <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <Header />

            {/* Subcategory Section */}
            <div className='py-4' style={{ backgroundColor: '#343a40' }}>
                <Container>
                    <h3 className="text-center text-light mb-4">SNAPNOW</h3>
                    <div className="d-flex overflow-auto px-3 py-3 gap-4 horizontal-scroll">
                        {
                            sub.length > 0 ?
                                sub.map((subcate, index) => (
                                    <div key={index} className="text-center flex-shrink-0 subcard-hover">
                                        <Link to={`/sublist/${subcate.id}`}>
                                        <img
                                            src={subcate.image}
                                            alt=""
                                            className="subcategory-image"
                                        />
                                        </Link>
                                        <div className="text-light mt-2 fw-bold">{subcate.name}</div>
                                    </div>
                                )) :
                                <h4 className='text-light'>No subcategory listed</h4>
                        }
                    </div>
                </Container>
            </div>

            {/* Product Section */}
            <Container className="my-5">
                <h3 className="text-center mb-4">Products</h3>
                <Row className="g-4">
                    {
                        pro.length > 0 ?
                            pro.map((prod, index) => (
                                <Col key={index} xs={12} sm={7} md={3} lg={4}>
                                    {/* <Card className="h-100 shadow-sm border-0 product-card"> */}
             <Card style={{ width: '23rem' }} className='mt-5  product-card ms-5'>

                                        <Card.Img
                                            variant="top"
                                            src={prod.image1}
                                            height="250px"
                                            width="250px"
                                            className="product-image"
                                        />
                                        <Card.Body className="bg-dark text-light">
                                            <Card.Title className="text-warning">{prod.product_name}</Card.Title>
                                            <Card.Text>
                                                <small className='text-secondary'>Subcategory: {prod.sub_category?.name}</small><br />
                                                <strong className='text-light'>$ {prod.price}</strong><br />
                                                
                                            </Card.Text>
                                                <div>
                                            <Link to={`/detail/${prod.id}`} className='btn btn-warning'>View Product</Link>
                                                </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            )) :
                            <h5 className='text-center text-muted'>No products available.</h5>
                    }
                </Row>
            </Container>
        </div>
    );
}

export default ListItems;
