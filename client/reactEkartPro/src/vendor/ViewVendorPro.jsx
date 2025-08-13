import React, { useEffect, useState } from 'react'
import { delVendorPro, getVendorProduct } from '../api/fetchApi'
import { toast } from 'react-toastify'
import UpdatePro from './UpdatePro'

function ViewVendorPro() {
    const header={
      "Authorization":`token ${sessionStorage.getItem("token")}`,
      "Content-Type":"application/json"
    }
    const[pro,setpro]=useState([])
    useEffect(()=>{
        getVendorProduct(header).then((res)=>{
            console.log(res.data);
            setpro(res.data)
            
        })
    },[])

    const delpro=(id)=>{
        delVendorPro(id,header).then(()=>{
            toast("Product Deleted!!!",{position:"bottom-center",type:"default"})
        })
    }
  return (
    <div>
        <div>
            <table className='table table-active table-bordered table-info'>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Description</th>
                        <th>Size</th>
                        <th>Price</th>
                        <th>Brand</th>
                        <th>Stock</th>
                        <th>Gender</th>
                        <th>Image 1</th>
                        <th>Image 2</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        pro.length>0?
                        pro.map((item)=>(
                            <tr>
                                <td>{item.product_name}</td>
                                <td>{item.description}</td>
                                <td>{item.size}</td>
                                <td>{item.price}</td>
                                <td>{item.brand}</td>
                                <td>{item.stock}</td>
                                <td>{item.gender}</td>
                                <td><img src={`http://127.0.0.1:8000${item.image1}`} style={{height:"70px",width:"70px"}}/></td>
                                <td>
                                    {
                                        item.image2?<img src={`http://127.0.0.1:8000${item.image2}`} style={{height:"70px",width:"70px"}}/>:<p>No image</p>
                                    }
                                    </td>
                                    <td>
                                        <div className='d-flex justify-content-center'>
                                            <UpdatePro id={item.id}/>
                                             <button className='btn btn-secondary' onClick={()=>delpro(`${item.id}`)}>Del</button>
                                        </div>
                                    </td>
                                
                            </tr>
                        ))
                        :<h4>No Products Added</h4>
                    }
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default ViewVendorPro