import React, { useEffect, useState } from 'react'
import { adminViewCustOrder } from '../api/fetchApi'

function Orders() {
    const[order,setord]=useState([])
    useEffect(()=>{
        adminViewCustOrder().then((res)=>{
            console.log(res.data);
            setord(res.data)
        })
    },[])
  return (
    <div>
        <table className='table table-bordered table-secondary table-striped'>
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Image</th>
                    <th>Ordered Date</th>
                    <th>Delivery Date</th>
                    <th>Username</th>
                    <th>Phone Number</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                {
                    order.length>0?
                    order.map((item)=>(
                        <tr>
                            <td>{item.product.product.product_name}</td>
                            <td>{item.quantity}</td>
                            <td>{item.payment}</td>
                            <td>{item.status}</td>
                            <td>
                                <img src={item.product.product.image1} height={"60px"} width={"60px"} alt="" srcset="" />
                            </td>
                            <td>{item.date}</td>
                            <td>{item.delivery_date}</td>
                            <td>{item.user.name.username}</td>
                            <td>{item.user.phone_num}</td>
                            <td>{item.user.name.email}</td>
                        </tr>

                    ))
                    :<h4>No orders</h4>
                }
            </tbody>
        </table>
    </div>
  )
}

export default Orders