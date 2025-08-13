import React, { useEffect, useState } from 'react';
import { getVendors, updateVendorStatus } from '../api/fetchApi';
import { toast } from 'react-toastify';

function VendorView() {
  const [vendors, setVendors] = useState([]);

  const headers = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = () => {
    getVendors(headers)
      .then((res) => setVendors(res.data))
      .catch(() => toast.error("Failed to fetch vendors"));
  };

  const handleStatusChange = (id, status) => {
    updateVendorStatus(id, status, headers)
      .then(() => {
        toast.success(`Vendor ${status}`);
        fetchVendors(); // Refresh list after status change
      })
      .catch(() => toast.error("Status update failed"));
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">All Vendors</h3>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Username</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Shop Name</th>
            <th>Shop Address</th>
            <th>Product</th>
            <th>District</th>
            <th>GST</th>
            <th>Logo</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((v, index) => (
            <tr key={index}>
              <td>{v.user?.username}</td>
              <td>{v.name}</td>
              <td>{v.user?.email}</td>
              <td>{v.phone_num}</td>
              <td>{v.address}</td>
              <td>{v.shop_name}</td>
              <td>{v.place}</td>
              <td>{v.product_name}</td>
              <td>{v.district}</td>
              <td>{v.gst}</td>
              <td>
                <img
                  src={`http://127.0.0.1:8000${v.logo}`}
                  alt="Vendor Logo"
                  style={{ height: "70px", width: "70px" }}
                />
              </td>
              <td>{v.status}</td>
              <td>
                <button
                  className="btn btn-success btn-sm me-2"
                  disabled={v.status === "approved"}
                  onClick={() => handleStatusChange(v.id, "approved")}
                >
                  Approve
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  disabled={v.status === "rejected"}
                  onClick={() => handleStatusChange(v.id, "rejected")}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VendorView;
