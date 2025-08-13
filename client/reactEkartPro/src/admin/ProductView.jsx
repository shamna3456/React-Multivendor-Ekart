import React, { useEffect, useState } from 'react'
import { delProd, getProduct } from '../api/fetchApi'
import { toast } from 'react-toastify';

function ProductView() {
  const[pro,setpro]=useState([])
  useEffect(() => {
  getProduct().then((res) => {
    console.log(res.data); 
    setpro(res.data)
  });
}, []);
const delproduct=(id)=>{
  delProd(id).then((res)=>{
    toast("product deleted",{position:"top-center",type:"default"})
  })
}
  return (
    <div>
        <table className='table table-bordered'>
                <thead>
                  <tr className='bg-secondary text-light'>
                    <th>PRODUCT NAME</th>
                    <th>DESCRIPTION</th>
                    <th>SIZE</th>
                    <th>IMAGE1</th>
                    <th>IMAGE2</th>
                    <th>PRICE</th>
                    <th>GENDER</th>
                    <th>STOCK</th>
                    <th>CATEGORY</th>
                    <th>SUBCATEGORY</th>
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
                        <td>
                          <img src={item.image1} height={"60px"} width={"60px"} alt="" srcset="" />
                        </td>
                         <td>
                          <img src={item.image2} height={"60px"} width={"60px"} alt="" srcset="" />
                        </td>
                        <td>{item.price}</td>
                        <td>{item.gender}</td>
                        <td>{item.stock}</td>
                        <td>{item.sub_category.category.category_name}</td>
                        <td>{item.sub_category.name}</td>
                        <td>
                          <button className='btn btn-danger' onClick={()=>delproduct(`${item.id}`)}>Del</button>
                        </td>
                      </tr>
                    ))
                    :<h4>no Products</h4>
                  }
               </tbody>
              </table>  
    </div>
  )
}

export default ProductView