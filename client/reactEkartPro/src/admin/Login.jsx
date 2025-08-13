import React, { useState } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { adminLogin, getUser } from '../api/fetchApi';

function Login() {
  const [log, setLogin] = useState({ username: "", password: "" });
  const nav = useNavigate();

  const submitForm = () => {
    const { username, password } = log;

    if (!username || !password) {
      toast("Please fill in all fields", { type: "warning" });
    } else {
      adminLogin(log)
        .then((res) => {
          const token = res.data.token;
          sessionStorage.setItem("token", token);
          localStorage.setItem("isAuthenticated", "true");

          const header = {
            Authorization: `token ${token}`,
          };

          getUser(header).then((res) => {
            const user = res.data;
            if (user.is_superuser) {
              toast("Admin Login Successful", { type: "success" });
              nav("/dash");
            } else if (user.is_staff) {
              toast("Vendor Login Successful", { type: "success" });
              nav("/vendor-dashboard");
            } else {
              toast("Customer Login Successful", { type: "success" });
              nav("/home");
            }
          });
        })
        .catch(() => {
          toast("Invalid credentials", { type: "error" });
        });
    }
  };

  return (
    <div className='d-flex justify-content-center align-items-center w-100 mt-5 '>
      <div className='w-50 p-4 border shadow mt-5'>
        <h1 className='text-center fw-bold text-info'>LOGIN</h1>
        <FloatingLabel controlId="floatingname" label="Username" className="mb-3">
          <Form.Control type="text" placeholder="UserName" onChange={(e) => setLogin({ ...log, username: e.target.value })} />
        </FloatingLabel>
        <FloatingLabel controlId="floatingPassword" label="Password">
          <Form.Control type="password" placeholder="Password" onChange={(e) => setLogin({ ...log, password: e.target.value })} />
        </FloatingLabel>
        <div className='d-flex justify-content-center mt-3 '>
          <button className='btn btn-info w-25' onClick={submitForm}>LOGIN</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
