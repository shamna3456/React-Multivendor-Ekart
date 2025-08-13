import { Routes, Route } from 'react-router-dom'
import FirstPage from './pages/FirstPage'
import Home from './pages/Home'
import { ToastContainer } from 'react-toastify'
import DashBoard from './admin/DashBoard'
// import './bootstrap.min.css'
import Login from './admin/Login'
import Carousel from './admin/Carousel'
import CategoryView from './admin/CategoryView'
import SubCategory from './admin/SubCategory'
import Brand from './admin/Brand'
import ListItems from './pages/ListItems'
import CustLogin from './pages/CustLogin'
import CustRegister from './pages/CustRegister'
import ViewDetail from './pages/ViewDetail'
import ViewCart from './pages/ViewCart'
import PlaceOrder from './pages/PlaceOrder'
import Profile from './pages/Profile'
import ConfirmOrder from './pages/ConfirmOrder'
import OrderedProductView from './pages/OrderedProductView'
import Wishlist from './pages/Wishlist'
import About from './pages/About'
import VentorRegister from './vendor/VentorRegister'
import VendorLogin from './pages/VendorLogin'
import VenDashboard from './vendor/VenDashboard'
import VendorView from './admin/VendorView'
import VendorAddPro from './vendor/VendorAddPro'
import ViewVendorPro from './vendor/ViewVendorPro'
import VendorProfile from './vendor/VendorProfile'
import EditVendorPro from './vendor/EditVendorPro'
import Subcategorylist from './pages/Subcategorylist'
import ProductSearch from './pages/ProductSearch'
import HomeVenProDetail from './pages/HomeVenProDetail'
import ProductView from './admin/ProductView'
import Orders from './admin/Orders'



// import './bootstrap.min.css'
function App() {


  return (
    <>

      <Routes>
        <Route path='/' element={<FirstPage/>}/>
        <Route path='home' element={<Home />} />

        <Route path='dash' element={<DashBoard />}>
        <Route path='cate' element={<CategoryView />} />
        <Route path='subcate' element={<SubCategory />} />
        <Route path='carosel' element={<Carousel />} />
        <Route path='brand' element={<Brand/>}/>
        <Route path='view_vendor' element={<VendorView/>}/>
        <Route path='adm_product' element={<ProductView/>}/>
        <Route path='adm_order' element={<Orders/>}/>
        </Route>
        
        <Route path='admin' element={<Login/>}/>
        <Route path='subcate' element={<SubCategory/>}/>
        <Route path='items/:id' element={<ListItems/>}/>
        <Route path='login' element={<CustLogin/>}/>
        <Route path='register' element={<CustRegister/>}/>
        <Route path='detail/:id' element={<ViewDetail/>}/>
        <Route path='cart' element={<ViewCart/>}/>
        <Route path='address' element={<PlaceOrder/>}/>
        <Route path='profile' element={<Profile/>}/>
        <Route path='order' element={<ConfirmOrder/>}/>
        <Route path='view' element={<OrderedProductView/>}/>
        <Route path='wishlist' element={<Wishlist/>}/>
        <Route path='about' element={<About/>}/>
        <Route path='sellerlogin' element={<VendorLogin/>}/>
        <Route path='sublist/:id' element={<Subcategorylist/>}/>
        <Route path='search' element={<ProductSearch/>}/>
        <Route path='venprodetail/:id' element={<HomeVenProDetail/>}/>
        


        <Route path='dashvendor' element={<VenDashboard/>}>
        <Route path='venreg' element={<VentorRegister/>}/>
        <Route path='addPro' element={<VendorAddPro/>}/>
        <Route path='viewPro' element={<ViewVendorPro/>}/>
        <Route path='viewProfile' element={<VendorProfile/>}/>
        <Route path='editProfile' element={<EditVendorPro/>}/>
        </Route>


        
      </Routes>

      <ToastContainer />

    </>
  )
}

export default App
