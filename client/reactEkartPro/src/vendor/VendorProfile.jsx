import React, { useEffect, useState } from 'react'
import Footer from '../pages/Footer'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import { getVendors } from '../api/fetchApi'
function VendorProfile() {
 const header={
      "Authorization":`token ${sessionStorage.getItem("token")}`,
      "Content-Type":"application/json"
    }
    const[profile,setprofile]=useState([])
    console.log(profile);
    
     useEffect(()=>{
        getVendors(header).then((res)=>{
            // console.log(res.data);
            setprofile(res.data)
        })
    },[])
  return (
   
    <div>
         <div>
       
        <div className='d-flex justify-content-center mb-5 mt-5'>
           <Row className='nb-5'>
   <Col> 
<img
src={`http://127.0.0.1:8000${profile[0]?.logo}`}
 
  
  style={{ width: "200px", height: "250px", objectFit: "cover" }}
/>

  </Col>

  <Col></Col>
  <Col>
  <h4>{profile[0]?.user?.username}</h4>
  <p>{profile[0]?.user?.email}</p>
  <p><i className='text-danger'>Phone Number:</i>{profile[0]?.phone_num}</p>
  <p><i className='text-danger'>Gender:</i>{profile[0]?.gender}</p>
  <p><i className='text-danger'>Product Name:</i>{profile[0]?.product_name}</p>
  <p><i className='text-danger'>Address:</i>{profile[0]?.address}</p>
  <p><i className='text-danger'>Shop Name:</i>{profile[0]?.shop_name}</p>
  <p><i className='text-danger'>Shop Address:</i>{profile[0]?.place}</p>
  <p><i className='text-danger'>District:</i>{profile[0]?.district}</p>
  <p><i className='text-danger'>GST:</i>{profile[0]?.gst}</p>
  {/* <p><i className='text-danger'></i><img  alt="" srcset="" /></p> */}



  </Col>
</Row>


        </div>
        <Footer/>
    </div>
    </div>
  )
}

export default VendorProfile