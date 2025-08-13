import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import '@fortawesome/fontawesome-free/css/all.min.css'; // Ensure FontAwesome is imported
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Badge from 'react-bootstrap/Badge';
import { countWishlist, getCartCount } from '../api/fetchApi';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


function Header() {
  const nav=useNavigate()
  const logout=()=>{
    const username=sessionStorage.getItem("username")
    if(sessionStorage.getItem("token")){
      sessionStorage.removeItem("token")
      sessionStorage.removeItem("username")
      toast(`${username} Logged out Successfully !!!`,{type:'default',position:'bottom-center'})
      nav('/home')
    }
    else{
      toast("No User !!! ",{type:"warning",position:"top-center"})
    }
  }
  const[badge,setbadge]=useState(0)
  const[wish,setCount]=useState(0)
  const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };
 useEffect(() => {
    if (sessionStorage.getItem("token")) {
      getCartCount(header).then((res) => {
        setbadge(res.data.count);
      });
     countWishlist(header).then((res)=>{
        setCount(res.data.count)

     })
    }
  }, []);
  const [searchTerm, setSearchTerm] = useState('');

const handleSearch = (e) => {
  e.preventDefault();
  if (searchTerm.trim() !== "") {
    nav(`/search?q=${searchTerm}`);
  }
};

  return (
    <div>
   <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand href="#home" ><img src="/header.png" alt="" height="50"
    className="d-inline-block align-top me-4"/>
</Navbar.Brand>
       
        <Form style={{ width: '50%' }} className='me-auto' onSubmit={handleSearch}>
  <InputGroup>
    <InputGroup.Text style={{
        backgroundColor: '#f0f5ff', border: '1px solid #ccc', borderRight: 'none',
        borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px',
      }}>
      <i className="fa-solid fa-magnifying-glass" style={{ color: '#7a7a7a' }}></i>
    </InputGroup.Text>
    <Form.Control
      className='p-2'
      type="search"
      placeholder="Search for Products, Brands and More"
      aria-label="Search"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{
        backgroundColor: '#f0f5ff', border: '1px solid #ccc', borderLeft: 'none',
        borderTopRightRadius: '10px', borderBottomRightRadius: '10px',
        fontSize: '17px', color: '#333',
      }}
    />
  </InputGroup>
</Form>

        <i className="fa-solid fa-user" />
         <NavDropdown title={<span style={{ color: 'black' }}>Login</span>}  id="collapsible-nav-dropdown" className='me-auto custom-dropdown-toggle'>
              <NavDropdown.Item >
              <Link to={'/register'} className='text-decoration-none fw-bolder text-dark'> New User? <span className='text-primary ms-3'>Sign up</span></Link>
              </NavDropdown.Item>
              <NavDropdown.Item ><Link to='/profile' className='text-decoration-none text-dark'><i className="fa-solid fa-id-badge me-2" />Profile</Link></NavDropdown.Item>
              <NavDropdown.Item ><Link to='/view' className='text-decoration-none text-dark'><i className="fa-solid fa-bag-shopping me-2" />Order</Link></NavDropdown.Item>
              <NavDropdown.Item ><Link to={'/wishlist'}className='text-decoration-none text-dark'><i className="fa-solid fa-heart-circle-plus me-2" />Wishlist <Badge bg="dark" style={{borderRadius:"360px"}}>{wish}</Badge></Link></NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
               <Link to={'/login'} className=' btn btn-outline-info fw-bolder d-flex justify-content-center'>LOGIN</Link>
              </NavDropdown.Item>
               <NavDropdown.Item href="#action/3.4">
                <Link className=' btn btn-outline-danger fw-bolder d-flex justify-content-center' onClick={()=>logout()}>LOGOUT</Link>
              </NavDropdown.Item>
            </NavDropdown>
        <Link to='/cart' className='btn'style={{marginRight:"40px"}}><i className ="fa-solid fa-cart-shopping me-2"/>Cart <Badge bg="secondary" style={{borderRadius:"360px"}}>{badge}</Badge></Link>
        <Link to='/sellerlogin' className='btn text-dark'><i className="fa-solid fa-house-laptop fa-xl me-2"/>Become a Seller</Link>                                              
      </Container>
    </Navbar>
      
      <div>
             
              <Row>
                <Col sm="5"></Col>
                <Col sm="1"><Link to='/home' className='text-decoration-none text-dark'>Home</Link></Col>
                <Col sm="1"><Link to='/about' className='text-decoration-none text-dark'>About</Link></Col>
                <Col sm="1"><Link to='/' className='text-decoration-none text-dark'>Exit</Link></Col>
              </Row>
            </div>
       <hr />
       </div>
  )
}

export default Header;
