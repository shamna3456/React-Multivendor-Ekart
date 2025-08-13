import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { getUpdateCategory, updateCategory } from '../api/fetchApi';
import { toast } from 'react-toastify';

function UpdateCat({ id }) {
  const [show, setShow] = useState(false);
  const [cat, setCat] = useState({ category_name: '', image: '' });

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    getUpdateCategory(id).then((res) => {
      setCat({
        category_name: res.data.category_name,
        image: '' // keep file field blank initially
      });
    });
  }, [id]);

  const formSubmit = () => {
    const form = new FormData();
    form.append('category_name', cat.category_name);
    if (cat.image) {
      form.append('image', cat.image); // only if user updated image
    }

    updateCategory(id, form, {
      'Content-Type': 'multipart/form-data'
    }).then(() => {
      toast('Category Updated', { type: 'info', position: 'top-center' });
      handleClose();
    });
  };

  return (
    <div>
      <Button variant="warning" onClick={handleShow}>
        Update
      </Button>
      <Modal show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title>Update Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FloatingLabel controlId="floatingcategory" label="Category Name" className="mb-3">
            <Form.Control
              type="text"
              placeholder="Category"
              value={cat.category_name}
              onChange={(e) =>
                setCat({ ...cat, category_name: e.target.value })
              }
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingImage" label="Category Image">
            <Form.Control
              type="file"
              placeholder="image"
              accept="image/*"
              onChange={(e) =>
                setCat({ ...cat, image: e.target.files[0] })
              }
            />
          </FloatingLabel>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={formSubmit}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default UpdateCat;
