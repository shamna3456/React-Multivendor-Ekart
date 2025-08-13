import React, { useEffect, useState } from 'react'
import { getVendorProduct, getVendors, UpdateVendors } from '../api/fetchApi'
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { toast } from 'react-toastify';

function EditVendorPro() {
    const header={
      "Authorization":`token ${sessionStorage.getItem("token")}`
    }
    const[pro,setpro]=useState({
      shop_name:"",product_name:"",gst:"",logo:"",name:"",place:"",phone_num:"",address:"",gender:"",district:""
    })
    console.log(pro);
    
    useEffect(()=>{
            getVendors(header).then((res)=>{
                console.log(res.data);
                setpro(res.data[0])
                
            })
    },[])


   
      const formSubmit = () => {
    const form = new FormData();
    form.append("address", pro.address);
    form.append("place", pro.place);
    form.append("phone_num", pro.phone_num);
    form.append("name", pro.name);
    form.append("district", pro.district);
    form.append("gender", pro.gender);
    form.append("product_name", pro.product_name);
    form.append("shop_name", pro.shop_name);
    form.append("gst", pro.gst);
   if (pro.logo instanceof File) {
  form.append("logo", pro.logo); 
   }
    UpdateVendors(pro.id,form,header).then(()=>{
      toast("Updated!!!",{type:"success",position:"bottom-center"})
    })

    }
  return (
    
     <div className="p-5 border shadow">
      <h2 className="text-center text-warning">Update Product</h2>
      <img
  src={ pro.gender === "male"
      ? "/usermale.jpg"
      : "/userfemale.png"
  }
  alt="profile"
  style={{ width: "60px", height: "60px", objectFit: "cover",borderRadius:"360px",border:"4px solid grey" }}
/>
      <span className=" text-dark fw-bolder fs-3 ">{pro.user?.username}</span>
      <form className='mt-4'>
        <FloatingLabel controlId="shop" label="Shop Name" className="mb-3">
          <Form.Control
            type="text"
            value={pro.shop_name}
            onChange={(e) => setpro({ ...pro, shop_name: e.target.value})}
          />
        </FloatingLabel>

        <FloatingLabel controlId="productname" label="Product Name" className="mb-3">
          <Form.Control
            type="text"
            value={pro.product_name}
            onChange={(e) => setpro({ ...pro, product_name: e.target.value })}
          />
        </FloatingLabel>
        <FloatingLabel controlId="gst" label="GST IN" className="mb-3">
          <Form.Control
            type="text"
            value={pro.gst}
            onChange={(e) => setpro({ ...pro, gst: e.target.value })}
          />
        </FloatingLabel>

        <Form.Label>Logo</Form.Label>
        <img src={`http://127.0.0.1:8000${pro.logo}`} alt="" height={"60px"} /> <br />
        <Form.Label> Change Logo</Form.Label>
        <Form.Control
          type="file"
          accept="image/*"
          className="mb-3"
          
          onChange={(e) => setpro({ ...pro, logo: e.target.files[0] })}
        />

       <hr className="border border-dark border-3 mb-4" />

        <FloatingLabel controlId="Vendor Name" label=" Vendor Name" className="mb-3">
          <Form.Control
            type="text"
            value={pro.name}
            onChange={(e) => setpro({ ...pro, name: e.target.value })}
          />
        </FloatingLabel>

        <FloatingLabel controlId="phone" label="Phone Number" className="mb-3">
          <Form.Control
            type="number"
            value={pro.phone_num}
            onChange={(e) => setpro({ ...pro, phone_num: e.target.value })}
          />
        </FloatingLabel>

        <FloatingLabel controlId="gender" label="Gender" className="mb-3">
          <Form.Select
            value={pro.gender}
            onChange={(e) => setpro({ ...pro, gender: e.target.value })}
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Form.Select>
        </FloatingLabel>

        <FloatingLabel controlId="place" label="Place" className="mb-3">
          <Form.Control
            type="text"
            value={pro. place}
            onChange={(e) => setpro({ ...pro, place: e.target.value })}
          />
        </FloatingLabel>
        <FloatingLabel controlId="address" label="Address" className="mb-3">
          <Form.Control
            type="text"
            value={pro.address}
            onChange={(e) => setpro({ ...pro, address: e.target.value })}
          />
        </FloatingLabel>
        <FloatingLabel controlId="district" label="District" className="mb-3">
          <Form.Control
            type="text"
            value={pro.district}
            onChange={(e) => setpro({ ...pro, district: e.target.value })}
          />
        </FloatingLabel>

        <div className="d-flex justify-content-center">
          <button className="btn btn-warning w-50" type="button" onClick={()=>formSubmit()}>
            Update
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditVendorPro;