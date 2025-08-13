import commonApi from "./commonApi";

export const getCategory=()=>{
    return commonApi("http://127.0.0.1:8000/category/","GET","","")
}
export const addCategory=(data,header)=>{
    return commonApi("http://127.0.0.1:8000/category/","POST",data,header)
}
export const getUpdateCategory=(id)=>{
    return commonApi(`http://127.0.0.1:8000/category/${id}/`,"GET","","")
}
export const updateCategory=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/category/${id}/`,"PUT",data,header)
}
export const deleteCategory=(id)=>{
    return commonApi(`http://127.0.0.1:8000/category/${id}/`,"DELETE","","")
}
export const getCarosel=()=>{
    return commonApi("http://127.0.0.1:8000/carosel/","GET","","")
}
export const deleteCarosel=(id)=>{
    return commonApi(`http://127.0.0.1:8000/carosel/${id}/`,"DELETE","","")
}
export const addCarosel=(data,header)=>{
    return commonApi("http://127.0.0.1:8000/carosel/","POST",data,header)
}
export const adminLogin=(data)=>{
    return commonApi("http://127.0.0.1:8000/token","POST",data,"")
}
export const getSubCategory=()=>{
    return commonApi("http://127.0.0.1:8000/subcategory/","GET","","")
}
export const addSubCategory=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/category/${id}/add_subcategory/`,"POST",data,header)
}
export const delSubCategory=(id)=>{
    return commonApi(`http://127.0.0.1:8000/subcategory/${id}/`,"DELETE","","")
}
export const getProduct=()=>{
    return commonApi("http://127.0.0.1:8000/product/","GET","","")
}
export const delProd=(id)=>{
    return commonApi(`http://127.0.0.1:8000/product/${id}/`,"DELETE","","")
}
export const getDetailofProduct=(id)=>{
    return commonApi(`http://127.0.0.1:8000/product/${id}/`,"GET","","")
}
export const addCustomer=(data)=>{
    return commonApi('http://127.0.0.1:8000/user/',"POST",data,"")
}
export const loginCustomer=(data)=>{
    return commonApi('http://127.0.0.1:8000/token',"POST",data,"")
}
export const addtoCart=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/product/${id}/add_to_cart/`,"POST",data,header)
}
export const getCart=(header)=>{
    return commonApi('http://127.0.0.1:8000/cart/',"GET","",header)
}
export const UpdateCartQuantity=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/cart/${id}/`,"PUT",data,header)
}
export const deleteCartItem=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/cart/${id}/`,"DELETE","",header)
}
export const addDeliverydetails=(data,header)=>{
    return commonApi('http://127.0.0.1:8000/customer/',"POST",data,header)
}
export const getCustomer=(header)=>{
    return commonApi('http://127.0.0.1:8000/customer/myprofile/',"GET","",header)
}
export const getUpdateCustomer=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/customer/${id}/`,"GET","",header)
}
export const UpdateCustomer=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/customer/${id}/`,"PUT",data,header)
}
export const addOrders=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/cart/${id}/place_order/`,"POST",data,header)
}
export const PlaceOrder=(data,header)=>{
    return commonApi("http://127.0.0.1:8000/place/","POST",data,header)
}
export const getOrders=(header)=>{
    return commonApi("http://127.0.0.1:8000/place/","GET","",header)
}
export const deleteOrder=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/place/${id}/`,"DELETE","",header)
}
export const addWishlist=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/product/${id}/add_to_wishlist/`,"POST","",header)
}
export const checkWishlist = (id, header) => {
  return commonApi(`http://127.0.0.1:8000/product/${id}/is_in_wishlist/`, "GET", "", header);
}
export const getWishlist=(header)=>{
    return commonApi("http://127.0.0.1:8000/wish/","GET","",header)
}
export const deleteWishlist = (id, header) => {
  return commonApi(`http://127.0.0.1:8000/wish/${id}/`, "DELETE", "", header);
}
export const getCartCount = (header) => {
  return commonApi("http://127.0.0.1:8000/cart/count/", "GET", "", header);
}
export const countWishlist=(header)=>{
    return commonApi("http://127.0.0.1:8000/wish/count_list/","GET","",header)
}
export const addVendor=(data,header)=>{
    return commonApi("http://127.0.0.1:8000/vendor/","POST",data,header)
}
export const getVendors = (header) => {
  return commonApi("http://127.0.0.1:8000/vendor/", "GET", "", header);
};
export const UpdateVendors = (id,data,header) => {
  return commonApi(`http://127.0.0.1:8000/vendor/${id}/`, "PATCH", data, header);
};
export const getUser = (header) => {
  return commonApi("http://127.0.0.1:8000/user/", "GET", "", header);
};
export const updateVendorStatus = (id, status, header) => {
  return commonApi(`http://127.0.0.1:8000/vendor/${id}/update_status/`, "PATCH",{ status },header)
};
// src/api/fetchApi.js

export const addVendorProduct = (data, header) => {
    return commonApi("http://127.0.0.1:8000/vendor_product/","POST",data,header)
}
export const getVendorProduct = ( header) => {
    return commonApi("http://127.0.0.1:8000/vendor_product/","GET","",header)
}
export const delVendorPro = (id,header) => {
  return commonApi(`http://127.0.0.1:8000/vendor_product/${id}/`, "DELETE","",header)
};
export const getEditVendorPro = (id,header) => {
  return commonApi(`http://127.0.0.1:8000/vendor_product/${id}/`, "GET","",header)
};
export const updateVendorPro = (id,data,header) => {
  return commonApi(`http://127.0.0.1:8000/vendor_product/${id}/`, "PATCH",data,header)
};
export const searchProducts = (keyword) => {
  return commonApi(`http://127.0.0.1:8000/search_product/?q=${keyword}`, "GET");
};
export const getAllVendorProducts = () => {
  return commonApi("http://127.0.0.1:8000/venpro/", "GET","","");
};

export const getVendorDetailofProduct=(id)=>{
    return commonApi(`http://127.0.0.1:8000/venpro/${id}/`,"GET","","")
}
export const VendorOrderProduct=(id)=>{
    return commonApi(`http://127.0.0.1:8000/venorder/${id}/`,"GET","","")
}
export const adminViewCustOrder = () => {
  return commonApi("http://127.0.0.1:8000/admOrder/", "GET","","");
};
