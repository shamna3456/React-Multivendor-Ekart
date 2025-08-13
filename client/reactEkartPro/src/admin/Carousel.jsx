import React, { useEffect, useState } from 'react';
import { getCarosel,deleteCarosel } from '../api/fetchApi';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { toast } from 'react-toastify';
import AddCarosel from './AddCarosel';


function CategoryView() {
  const [carosel, setCarosel] = useState([]);

  const loadCategories = () => {
    getCarosel().then((res) => {
      setCarosel(res.data);
    });
  };

  useEffect(() => {
    getCarosel().then((res)=>{
        setCarosel(res.data)

    })
  }, []);

  const delCarosel = (id) => {
    deleteCarosel(id).then(() => {
      toast("Carosel deleted !!!", { type: "info",position:"top-center" });
      loadCategories();
    });
  };

  return (
    <>
      <h1 className='text-center text-primary mt-4'>
        <u><i>CAROSEL</i></u>
      </h1>

      <Container>
        <Row className='mt-5'>
          <Col sm={2}>
           <AddCarosel/>
          </Col>

          <Col sm={10}>
         
              <table className='table table-bordered me-5'>
                <thead>
                  <tr className='bg-secondary text-light'>
                    <th>IMAGE</th>
                   
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                 {
                    carosel.length>0?
                    carosel.map((item)=>(
                    <tr className='bg-light' >
                      <td>
                        <img src={item.image} alt="category" style={{ height: '200px', width: '700px' }} />
                      </td>
                      <td>
                       <div className='d-flex'>
                       
                        <button className='btn btn-danger ms-4' onClick={()=>delCarosel(`${item.id}`)}>Delete</button>
                       </div>
                      </td>
                    </tr>

                    ))
                    :<h4>Add Carosel</h4>
                 }
                </tbody>
              </table>
          
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default CategoryView;
