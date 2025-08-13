// src/vendor/VendorAddPro.jsx

import React, { useState } from "react";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";
import { addVendorProduct } from "../api/fetchApi";

function VendorAddPro() {
  const [prod, setProd] = useState({
    product_name: "",
    description: "",
    brand: "",
    price: "",
    gender: "",
    stock: "",
    image1: null,
    image2: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      product_name,
      description,
      price,
      stock,
      image1,
      size,
    } = prod;

    if (!product_name || !description || !price || !stock || !image1) {
      toast("Fill all the required fields", { position: "bottom-center" });
      return;
    }

    const form = new FormData();
    form.append("product_name", prod.product_name);
    form.append("description", prod.description);
    form.append("price", prod.price);
    form.append("stock", prod.stock);
    if (prod.gender) form.append("gender", prod.gender);
    if (prod.brand) form.append("brand", prod.brand);
    form.append("image1", prod.image1);
    form.append("size", prod.size);
    if (prod.image2) form.append("image2", prod.image2);

    const header = {
      Authorization: `token ${sessionStorage.getItem("token")}`,
    };

    addVendorProduct(form, header).then((res) => {
     toast("product added",{position:"top-center",type:"success"})
    });
  };

  return (
    <div className="p-5 border shadow">
      <h2 className="text-center text-warning">Add Product</h2>
      <form onSubmit={handleSubmit}>
        <FloatingLabel controlId="productName" label="Product Name" className="mb-3">
          <Form.Control
            type="text"
            value={prod.product_name}
            onChange={(e) => setProd({ ...prod, product_name: e.target.value })}
          />
        </FloatingLabel>

        <FloatingLabel controlId="description" label="Description" className="mb-3">
          <Form.Control
            type="text"
            value={prod.description}
            onChange={(e) => setProd({ ...prod, description: e.target.value })}
          />
        </FloatingLabel>
        <FloatingLabel controlId="size" label="Size" className="mb-3">
          <Form.Control
            type="text"
            value={prod.size}
            onChange={(e) => setProd({ ...prod, size: e.target.value })}
          />
        </FloatingLabel>

        <Form.Label>Product Image 1</Form.Label>
        <Form.Control
          type="file"
          accept="image/*"
          className="mb-3"
          onChange={(e) => setProd({ ...prod, image1: e.target.files[0] })}
        />

        <Form.Label>Product Image 2</Form.Label>
        <Form.Control
          type="file"
          accept="image/*"
          className="mb-3"
          onChange={(e) => setProd({ ...prod, image2: e.target.files[0] })}
        />

        <FloatingLabel controlId="brand" label="Brand" className="mb-3">
          <Form.Control
            type="text"
            value={prod.brand}
            onChange={(e) => setProd({ ...prod, brand: e.target.value })}
          />
        </FloatingLabel>

        <FloatingLabel controlId="price" label="Price" className="mb-3">
          <Form.Control
            type="number"
            value={prod.price}
            onChange={(e) => setProd({ ...prod, price: e.target.value })}
          />
        </FloatingLabel>

        <FloatingLabel controlId="gender" label="Gender" className="mb-3">
          <Form.Select
            value={prod.gender}
            onChange={(e) => setProd({ ...prod, gender: e.target.value })}
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Form.Select>
        </FloatingLabel>

        <FloatingLabel controlId="stock" label="Stock" className="mb-3">
          <Form.Control
            type="number"
            value={prod.stock}
            onChange={(e) => setProd({ ...prod, stock: e.target.value })}
          />
        </FloatingLabel>

        <div className="d-flex justify-content-center">
          <button className="btn btn-warning w-50" type="submit">
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default VendorAddPro;
