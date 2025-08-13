import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Header from './Header';
import Footer from './Footer';

function About() {
  return (
    <div>
        <Header/>

    <div className="py-5" style={{ backgroundColor: '#f9f9f9' }}>
      <Container>
        {/* <h2 className="text-center text-primary mb-4">About SNAPNOW</h2> */}
        <div className='d-flex justify-content-center'>
        <img src="./header.png" alt="" style={{height:"300px",marginBottom:"40px"}} />

        </div>
        <p className="text-center mb-5 w-75 mx-auto" style={{ fontSize: '18px', lineHeight: '1.6' }}>
          SNAPNOW is your one-stop destination for seamless online shopping. Built with precision, style, and user-friendliness in mind, we bring you a modern eCommerce experience that connects people with products they love. Whether you're buying your essentials or exploring new brands, SNAPNOW is here to make it smooth, secure, and satisfying.
        </p>

        <Row className="g-4">
          <Col md={4}>
            <Card className="shadow h-100 border-0">
              <Card.Body>
                <Card.Title className="text-center text-primary">Our Vision</Card.Title>
                <Card.Text className="text-center">
                  To redefine digital shopping by combining speed, trust, and innovation—making online buying enjoyable for everyone, everywhere.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow h-100 border-0">
              <Card.Body>
                <Card.Title className="text-center text-primary">Our Mission</Card.Title>
                <Card.Text className="text-center">
                  To deliver a user-friendly, secure, and personalized shopping experience by continuously improving features and supporting local businesses.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow h-100 border-0">
              <Card.Body>
                <Card.Title className="text-center text-primary">Why SNAPNOW?</Card.Title>
                <Card.Text className="text-center">
                  Fast product discovery, real-time order tracking, trusted payment systems, and unmatched customer support—SNAPNOW is built for shoppers who expect more.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <div className="mt-5 text-center">
          <h4 className="text-dark">Join thousands of users who shop smarter with SNAPNOW!</h4>
          <p className="text-muted">We’re not just a platform. We’re a movement to empower digital buyers and sellers alike.</p>
        </div>
      </Container>
    </div>
      <Footer/>

    </div>

  );
}

export default About;
