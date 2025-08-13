import React, { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import { getCustomer } from '../api/fetchApi'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import EditProfile from './EditProfile'

function Profile() {
    const[cust,setCust]=useState({})
    console.log(cust);
    useEffect(()=>{
         const header={
        "Authorization":`token ${sessionStorage.getItem("token")}`,
        "Content-Type":"application/json"
        }
        getCustomer(header).then((res)=>{
            // console.log(res.data);
            setCust(res.data)
            
        })
    },[])
    
  return (
    <div>
        <Header/>
        <div className='d-flex justify-content-center mb-5 mt-5'>
           <Row className='nb-5'>
  <Col> 
<img
  src={
    cust.image
      ? cust.image
      : cust.gender === "male"
      ? "/usermale.jpg"
      : "/userfemale.png"
  }
  alt="profile"
  style={{ width: "200px", height: "250px", objectFit: "cover",borderRadius:"360px",border:"4px solid grey" }}
/>
<EditProfile id={cust.id}/>
  </Col>
  <Col></Col>
  <Col>
  <h4>{cust.name?.username}</h4>
  <p>{cust.name?.email}</p>
  <p><i className='text-danger'>Phone Number:</i>{cust.phone_num}</p>
  <p><i className='text-danger'>Gender:</i>{cust.gender}</p>
  <p><i className='text-danger'>Address:</i>{cust.address}</p>
  <p><i className='text-danger'>Pincode:</i>{cust.pincode}</p>
  <p><i className='text-danger'>Landmark:</i>{cust.landmark}</p>
  <p><i className='text-danger'>District:</i>{cust.district}</p>


  </Col>
</Row>


        </div>
        <Footer/>
    </div>
  )
}

export default Profile