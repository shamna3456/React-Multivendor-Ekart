import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../api/fetchApi';
import Header from './Header';
import Footer from './Footer';
import { Link } from 'react-router-dom';

function ProductSearch() {
  const [params] = useSearchParams();
  const [results, setResults] = useState([]);
  const query = params.get('q');

  useEffect(() => {
    if (query) {
      searchProducts(query).then((res) => {
        setResults(res.data);  // Assume it returns vendor + admin products
      });
    }
  }, [query]);

  return (
    <div>
        <Header/>
    <div className="container mt-4">
      <div className='d-flex justify-content-center'>
        <h4>Search Results for: <span className="text-danger">{query}</span></h4>
      </div>
      <div className="row">
        {results.length > 0 ? results.map((prod, index) => (
          <div className="col-md-3" key={index}>
            <div className="card mb-3">
              <img src={`http://127.0.0.1:8000${prod.image1}`} alt={prod.product_name} className="card-img-top"  style={{height:"200px",width:"200px"}}/>
              <div className="card-body">
                <h5>{prod.product_name}</h5>
                <p>₹{prod.price}</p>
            <Link to={`/detail/${prod.id}`} className='btn btn-warning mt-3'>View Details</Link>

              </div>
            </div>
          </div>
        )) : <p>No products found.</p>}
      </div>
    </div>
    <Footer/>
    </div>
  );
}

export default ProductSearch;
