import React, { useState } from 'react'
import Col from 'react-bootstrap/esm/Col';
import Row from 'react-bootstrap/esm/Row';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Footer from './Footer';
import Header from './Header';
import { toast } from 'react-toastify';
import { addDeliverydetails } from '../api/fetchApi';

function PlaceOrder() {
    const[addrs,setadd]=useState({})
    console.log(addrs);

    const formSubmit = () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
        toast("Login First", {
            autoClose: false,
            closeButton: true,
            position: 'top-center',
            type: "warning"
        });
        return; 
    }

    const { address, pincode, phone_num, landmark, district } = addrs;

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone_num)) {
        toast("Invalid phone number. Enter a 10-digit number.", {
            type: "error",
            position: "bottom-center",
        });
        return; //  stop further execution
    }

    if (!address || !pincode || !phone_num || !landmark || !district) {
        toast("Fill the form !!!", {
            type: "warning",
            position: "bottom-center"
        });
        return;
    }

    const form = new FormData();
    form.append("address", addrs.address);
    form.append("pincode", addrs.pincode);
    form.append("phone_num", addrs.phone_num);
    if (addrs.gender) form.append("gender", addrs.gender);
    form.append("landmark", addrs.landmark);
    form.append("district", addrs.district);
    if (addrs.image) form.append("image", addrs.image);

    const header = {
        "Authorization": `token ${token}`,
        "Content-Type": "multipart/form-data"
    };

    addDeliverydetails(form, header).then((res) => {
        toast("Details Saved !!!", {
            type: "info",
            position: "bottom-center"
        });
    });
};

  return (
    <div>
        <Header/>
    <div className='d-flex justify-content-center w-100 mt-5'>
        <div className='w-75 p-5 border shadow'>
            <h1 className='text-center'>Delivery Details</h1>
            <Row>
            <Col sm="6">
                    <FloatingLabel controlId="floatingaddress"  label="Address" className="mb-3 mt-3" >
                    <Form.Control type="text" placeholder="address" onChange={(e)=>{setadd({...addrs,address:e.target.value})}} />
                    </FloatingLabel>
            </Col>
            <Col sm="6">
                    <FloatingLabel controlId="floatingpincode"  label="Pincode" className="mb-3 mt-3" >
                    <Form.Control type="text" placeholder="pincode" onChange={(e)=>{setadd({...addrs,pincode:e.target.value})}} />
                    </FloatingLabel>
            </Col>
             <Col sm="6">
                    <FloatingLabel controlId="floatingnum"  label="Phone Number" className="mb-3 mt-3" >
                    <Form.Control type="text" placeholder="Phone number" onChange={(e)=>{setadd({...addrs,phone_num:e.target.value})}} />
                    </FloatingLabel>
            </Col>
             <Col sm="6">
                    <label className="mb-3 mt-3">Profie Picture</label>
                    <Form.Control type="file" placeholder=" image" onChange={(e)=>{setadd({...addrs,image:e.target.files[0]})}} />
                    
            </Col>
            <Col sm="6">
                    <FloatingLabel controlId="floatingSelect" label="Gender" className="mb-3 mt-3">
                    <Form.Select aria-label="Floating label select example"  onChange={(e) => setadd({ ...addrs, gender: e.target.value })}>
                       
                         <option value="male">Male</option>
                          <option value="female">Female</option>
                        <option value="other">Other</option>
                    </Form.Select>
                    </FloatingLabel>
            </Col>
            <Col sm="6">
                    <FloatingLabel controlId="floatinglandmark"  label="Landmark" className="mb-3 mt-3" >
                    <Form.Control type="text" placeholder="land mark" onChange={(e)=>{setadd({...addrs,landmark:e.target.value})}} />
                    </FloatingLabel>
            </Col>
           
            <Col sm="6">
                    <FloatingLabel controlId="floatingSelect" label="Select District" className="mb-3 mt-3">
                    <Form.Select aria-label="Floating label select district"  onChange={(e) => setadd({ ...addrs, district: e.target.value })}>
                                         <option>Choose your district</option>
                                          <option value="Kozhikode">Kozhikode</option>
                                        <option value="Ernakulam">Ernakulam</option>
                                        <option value="Malappuram">Malappuram</option>
                                        <option value="Thrissur">Thrissur</option>
                                        <option value="Kollam">Kollam</option>
                                        <option value="Palakkad">Palakkad</option>
                                        <option value="Kannur">Kannur</option>
                                        <option value="Wayanad">Wayanad</option>
                                        <option value="Pathanamthitta">Pathanamthitta</option>
                                        <option value="Kottayam">Kottayam</option>
                                        <option value="Alappuzha">Alappuzha</option>
                                        <option value="Idukki">Idukki</option>
                                        <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                                         <option value="Kasargod">Kasargod</option>
                             </Form.Select>
                            </FloatingLabel>
            </Col>
        </Row>
        <div className='d-flex justify-content-center'>
            <button className='btn btn-dark w-25' onClick={()=>formSubmit()}>Save Details</button>
        </div>
        </div>
    </div>
    <Footer/>
    </div>
  )
}

export default PlaceOrder;