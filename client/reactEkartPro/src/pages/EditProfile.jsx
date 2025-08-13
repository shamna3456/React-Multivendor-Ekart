import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { getUpdateCustomer, UpdateCustomer } from '../api/fetchApi';
import { toast } from 'react-toastify';

function EditProfile({ id }) {
    console.log(id);
    
  const header = {
    Authorization: `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "multipart/form-data",
  };

  const [pro, setPro] = useState({
    address: "",
    pincode: "",
    phone_num: "",
    landmark: "",
    gender: "",
    district: "",
    image: null,
  });

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Load customer data into state
  useEffect(() => {
    getUpdateCustomer(id, header).then((res) => {
      setPro(res.data);
    });
  }, [id]);

  const formSubmit = () => {
    const form = new FormData();
    form.append("address", pro.address);
    form.append("pincode", pro.pincode);
    form.append("phone_num", pro.phone_num);
    form.append("landmark", pro.landmark);
    form.append("district", pro.district);
    form.append("gender", pro.gender);
    if (pro.image) form.append("image", pro.image);

    UpdateCustomer(id, form, header).then(() => {
      toast("Profile Updated", { position: "top-center", type: "info" });
    });
  };

  return (
    <div>
      <button className='btn btn-outline-danger mt-4' style={{ marginLeft: "80px" }} onClick={handleShow}>
        Edit
      </button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title><b>Edit Profile</b></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col sm="6">
              <FloatingLabel controlId="floatingaddress" label="Address" className="mb-3 mt-3">
                <Form.Control type="text" placeholder="Address" value={pro.address} onChange={(e) => setPro({ ...pro, address: e.target.value })} />
              </FloatingLabel>
            </Col>

            <Col sm="6">
              <FloatingLabel controlId="floatingpincode" label="Pincode" className="mb-3 mt-3">
                <Form.Control type="text" placeholder="Pincode" value={pro.pincode} onChange={(e) => setPro({ ...pro, pincode: e.target.value })} />
              </FloatingLabel>
            </Col>

            <Col sm="6">
              <FloatingLabel controlId="floatingnum" label="Phone Number" className="mb-3 mt-3">
                <Form.Control type="text" placeholder="Phone number" value={pro.phone_num} onChange={(e) => setPro({ ...pro, phone_num: e.target.value })} />
              </FloatingLabel>
            </Col>

            <Col sm="6">
              <label className="mb-3 mt-3">Profile Picture</label>
              <Form.Control type="file" onChange={(e) => setPro({ ...pro, image: e.target.files[0] })} />
            </Col>

            <Col sm="6">
              <FloatingLabel controlId="floatingSelectGender" label="Gender" className="mb-3 mt-3">
                <Form.Select value={pro.gender} onChange={(e) => setPro({ ...pro, gender: e.target.value })}>
                  <option value="">Choose gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Form.Select>
              </FloatingLabel>
            </Col>

            <Col sm="6">
              <FloatingLabel controlId="floatinglandmark" label="Landmark" className="mb-3 mt-3">
                <Form.Control type="text" placeholder="Landmark" value={pro.landmark} onChange={(e) => setPro({ ...pro, landmark: e.target.value })} />
              </FloatingLabel>
            </Col>

            <Col sm="6">
              <FloatingLabel controlId="floatingSelectDistrict" label="District" className="mb-3 mt-3">
                <Form.Select value={pro.district} onChange={(e) => setPro({ ...pro, district: e.target.value })}>
                  <option>Choose your district</option>
                  <option value="Kozhikode">Kozhikode</option>
                  <option value="Ernakulam">Ernakulam</option>
                  <option value="Malappuram">Malappuram</option>
                  <option value="Thrissur">Thrissur</option>
                  <option value="Kollam">Kollam</option>
                  <option value="Palakkad">Palakkad</option>
                  <option value="Kannur">Kannur</option>
                  <option value="Wayanad">Wayanad</option>
                  <option value="Pathanamthitta">Pathanamthitta</option>
                  <option value="Kottayam">Kottayam</option>
                  <option value="Alappuzha">Alappuzha</option>
                  <option value="Idukki">Idukki</option>
                  <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                  <option value="Kasargod">Kasargod</option>
                </Form.Select>
              </FloatingLabel>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => { formSubmit(); handleClose(); }}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default EditProfile;
