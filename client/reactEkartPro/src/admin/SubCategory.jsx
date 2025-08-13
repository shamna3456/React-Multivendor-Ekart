import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { delSubCategory, getSubCategory } from '../api/fetchApi';
import AddPro from './AddPro';
import { toast } from 'react-toastify';

function SubCategory() {
  const[sub,setSub]=useState([])
  console.log(sub);
  
  useEffect(()=>{
    getSubCategory().then((res)=>{
      setSub(res.data)
    })
  },[])
const delsubcate=(id)=>{
  delSubCategory(id).then(()=>{
    toast("SubCategory Deleted!!!",{type:"success",position:"top-center"})
  })

}
  return (
    <div>
       <h1 className='text-center text-primary mt-4'>
              <u><i>SUBCATEGORY</i></u> </h1>
            <table className='table table-bordered'>
                      <thead>
                        <tr className='bg-secondary text-light'>
                          <th>SUBCATEGORY NAME</th>
                          <th>CATEGORY</th>
                          <th>IMAGE</th>
                          <th>ACTION</th>
                          <th>PRODUCTS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {
                          sub.length>0?
                          sub.map((subcate)=>(
                             <tr className='bg-light'>
                            <td>{subcate.name}</td>
                            <td>{subcate.category.category_name}</td>
                            <td><img src={subcate.image} alt="" style={{height:"150px",width:"140px"}}/></td>
                            <td>
                             <div className='d-flex'>
                              
                              <button className='btn btn-danger ms-4' onClick={()=>delsubcate(`${subcate.id}`)}>Delete</button>
                             </div>
                            </td>
                            <td>
                              <AddPro id={subcate.id}/>
                            </td>
                        </tr>
                          ))
                          :<h4>No Items</h4>
                        }
                      </tbody>
                    </table>
                 
                
    </div>
  )
}

export default SubCategory