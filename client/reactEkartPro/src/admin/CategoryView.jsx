import React, { useEffect, useState } from 'react';
import { deleteCategory, getCategory } from '../api/fetchApi';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AddCat from './AddCat';
import { toast } from 'react-toastify';
import UpdateCat from './UpdateCat';
import AddSubcategory from './AddSubcategory';

function CategoryView() {
  const [cat, setCat] = useState([]);

  const loadCategories = () => {
    getCategory().then((res) => {
      setCat(res.data);
    });
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const delCat = (id) => {
    deleteCategory(id).then(() => {
      toast("Category deleted !!!", { type: "info",position:"top-center" });
      loadCategories();
    });
  };

  return (
    <>
      <h1 className='text-center text-primary mt-4'>
        <u><i>CATEGORY</i></u>
      </h1>

      <Container>
        <Row className='mt-5'>
          <Col sm={2}>
            <AddCat />
          </Col>

          <Col sm={10}>
            {cat.length > 0 ? (
              <table className='table table-bordered'>
                <thead>
                  <tr className='bg-secondary text-light'>
                    <th>CATEGORY NAME</th>
                    <th>IMAGE</th>
                    <th>ACTIONS</th>
                    <th>SubCategory</th>
                  </tr>
                </thead>
                <tbody>
                  {cat.map((item, index) => (
                    <tr className='bg-light' key={index}>
                      <td>{item.category_name}</td>
                      <td>
                        <img src={item.image} alt="category" style={{ height: '60px', width: '100px' }} />
                      </td>
                      <td>
                       <div className='d-flex'>
                         <UpdateCat id={item.id}/>
                        <button className='btn btn-danger ms-4' onClick={() => delCat(item.id)}>Delete</button>
                       </div>
                      </td>
                      <td>
                        <AddSubcategory id={item.id}/> 
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center mt-4">
                <h4 className="text-danger">No Category Data Found</h4>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default CategoryView;
