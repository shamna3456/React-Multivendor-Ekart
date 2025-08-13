import React, { useState } from 'react'
import Col from 'react-bootstrap/esm/Col';
import Row from 'react-bootstrap/esm/Row';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Footer from '../pages/Footer';
import Header from '../pages/Header';
import { toast } from 'react-toastify';
import { addVendor } from '../api/fetchApi';

function VentorRegister() {
        const[prod,setpro]=useState({})
        const formSubmit = () => {
    const { name, phone_num, gender, address, shop_name, place, district, gst, product_name, logo } = prod;

    const phoneRegex = /^[0-9]{10}$/;
    if (!name || !phone_num || !gender || !address || !shop_name || !place || !district || !gst || !product_name) {
        toast("Fill all the fields !!!", { position: "bottom-center", type: "warning" });
        return;
    }

    if (!phoneRegex.test(phone_num)) {
        toast("Invalid phone number. Enter a 10-digit number.", {
            type: "error",
            position: "bottom-center",
        });
        return;
    }

    const form = new FormData();
    form.append("name", name);
    form.append("phone_num", phone_num);
    form.append("gender", gender);
    form.append("address", address);
    form.append("shop_name", shop_name);
    form.append("place", place);
    form.append("district", district);
    form.append("gst", gst);
    form.append("product_name", product_name);
    if (logo) form.append("logo", logo);

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "multipart/form-data"
    };

    addVendor(form, header).then((res) => {
        toast("Details Saved Successfully", { position: "bottom-center" });
    }).catch((err) => {
        toast("Error saving vendor. Please check your data.", { type: "error", position: "bottom-center" });
        console.error(err);
    });
};

  return (
    <div>
            
        <div className='d-flex justify-content-center w-100 mt-5'>
            <div className='w-75 p-5 border shadow'>
                <h1 className='text-center' style={{color:"navy"}}>Become a Seller</h1>
                <Row>
                <Col sm="6">
                        <FloatingLabel controlId="floatingname"  label="Seller Name" className="mb-3 mt-3" >
                        <Form.Control type="text" placeholder="name" onChange={(e)=>{setpro({...prod,name:e.target.value})}} />
                        </FloatingLabel>
                </Col>
                
                 <Col sm="6">
                        <FloatingLabel controlId="floatingnum"  label="Phone Number" className="mb-3 mt-3" >
                        <Form.Control type="text" placeholder="Phone number" onChange={(e)=>{setpro({...prod,phone_num:e.target.value})}} />
                        </FloatingLabel>
                </Col>
                <Col sm="6">
                        <FloatingLabel controlId="floatingSelect" label="Gender" className="mb-3 mt-3">
                        <Form.Select aria-label="Floating label select example"  onChange={(e) => setpro({ ...prod, gender: e.target.value })}>
                             <option value="" disabled>select</option>
                             <option value="male">Male</option>
                              <option value="female">Female</option>
                            <option value="other">Other</option>
                        </Form.Select>
                        </FloatingLabel>
                </Col>
                <Col sm="6">
                        <FloatingLabel controlId="floatingaddress"  label=" Seller Address" className="mb-3 mt-3" >
                        <Form.Control type="text" placeholder="address" onChange={(e)=>{setpro({...prod,address:e.target.value})}} />
                        </FloatingLabel>
                </Col>
               
               <h5 style={{color:"navy"}}> <u>Shop Details</u> </h5>
               
               <Col sm="6">
                        <FloatingLabel controlId="floatingName"  label="Shop Name" className="mb-3 mt-3" >
                        <Form.Control type="text" placeholder="product" onChange={(e)=>{setpro({...prod,shop_name:e.target.value})}} />
                        </FloatingLabel>
                </Col>
                <Col sm="6">
                        <FloatingLabel controlId="floatingproduct"  label="Product Name" className="mb-3 mt-3" >
                        <Form.Control type="text" placeholder="product" onChange={(e)=>{setpro({...prod,product_name:e.target.value})}} />
                        </FloatingLabel>
                </Col>
                <Col sm="6">
                        <FloatingLabel controlId="floatingplace"  label="Shop Address" className="mb-3 mt-3" >
                        <Form.Control type="text" placeholder="place" onChange={(e)=>{setpro({...prod,place:e.target.value})}} />
                        </FloatingLabel>
                </Col>
                <Col sm="6">
                        <FloatingLabel controlId="floatinggst"  label="Gst Number" className="mb-3 mt-3" >
                        <Form.Control type="text" placeholder="gst" onChange={(e)=>{setpro({...prod,gst:e.target.value})}} />
                        </FloatingLabel>
                </Col>
                
                <Col sm="6">
                        <FloatingLabel controlId="floatingSelect" label="Select District" className="mb-3 mt-3">
                        <Form.Select aria-label="Floating label select district"  onChange={(e) => setpro({ ...prod, district: e.target.value })}>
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
                <Col sm="6">
                        <label className="mb-3 mt-3">Company Logo</label>
                        <Form.Control type="file" placeholder=" image" onChange={(e)=>{setpro({...prod,logo:e.target.files[0]})}} />
                        
                </Col>
            </Row>
            <div className='d-flex justify-content-center'>
                <button className='btn mt-5  w-25' style={{backgroundColor:"navy",color:"white"}} onClick={()=>formSubmit()}>Save Details</button>
            </div>
            </div>
        </div>
        <Footer/>
        </div>
  )
}

export default VentorRegister