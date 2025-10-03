
import { Route, Routes } from "react-router-dom"
import Home from "./pages/Homepage/Home"
import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"
import Register from "./Authpages/Register"
import Login from "./Authpages/Login"
import ProductDetails from "./pages/Product/ProductDetails"
import { WrapperProvider } from "./StateManagement/ContextAPI"
import ProductPage from "./pages/Product/ProductPage"
import Admin from "./AdminDashboard&Pages&Components/AdminPages/Admin"
import Dashboard from "./AdminDashboard&Pages&Components/AdminPages/Dashboard"
import AdminProducts from "./AdminDashboard&Pages&Components/AdminPages/AdminProducts"
import AddAdminProduct from "./AdminDashboard&Pages&Components/AdminPages/AddAdminProduct"
import OrdersPage from "./AdminDashboard&Pages&Components/AdminPages/OrdersPage"
import OrderDetails from "./AdminDashboard&Pages&Components/AdminComponents/OrdersComponents/OrderDetails"
import CustomersPage from "./AdminDashboard&Pages&Components/AdminPages/CustomersPage"
import AdminDealers from "./AdminDashboard&Pages&Components/AdminPages/AdminDealers"
import ShippingPage from "./AdminDashboard&Pages&Components/AdminPages/ShippingPage"
import AdminProfilePage from "./AdminDashboard&Pages&Components/AdminPages/AdminProfilePage"
import UserProfile from "./Authpages/UserProfile"
import CheckOutpage from "./pages/CheckOutpage/CheckOutpage"
import OrderPaymentMethods from "./pages/OrderPayment/OrderPaymentMethods"
import ContactPage from "./pages/Contage-page/ContactPage"
import AboutUs from "./pages/About-Us/AboutUs"
import Blogpage from "./pages/Blog-page/BlogPage"



function App() {


  return (
    <>
      <WrapperProvider>


        <Routes>
          <Route path="/" element={<Navbar />}>
            <Route index element={<Home />} />
            <Route path="product-page" element={<ProductPage />} />
            <Route path="auth/register" element={<Register />} />
            <Route path="auth/login" element={<Login />} />
            <Route path="/:category/product-details/:id" element={<ProductDetails />} />
            <Route path="/customer-profile" element={<UserProfile/>}/>
            <Route path="/checkout-page" element={<CheckOutpage/>}/>
            <Route path="/:orderId/select-payment-options" element={<OrderPaymentMethods/>}/>
            <Route path="/contact-page" element={<ContactPage/>}/>
            <Route path="/about-us-page" element={<AboutUs/>}/>
            <Route path="/blog-page" element={<Blogpage/>}/>
          </Route>e


          <Route path='/admin' element={<Admin/>}>
            <Route path='dashboard' element={<Dashboard/>} />
            <Route path='products' element={<AdminProducts/>} />
            <Route path='addproduct' element={<AddAdminProduct/>} />
            <Route path='admin-order-page' element={<OrdersPage/>} />
            <Route path='admin-order-details/:orderId' element={<OrderDetails/>} />
            <Route path='admin-customer-page' element={<CustomersPage/>} />
            <Route path='admin-dealer-page' element={<AdminDealers/>} />
            <Route path='admin-shippment-page' element={<ShippingPage/>} />
            <Route path='admin-profile-page' element={<AdminProfilePage/>} />
            
          </Route>
        </Routes>
        <Footer />
      </WrapperProvider>


    </>
  )
}

export default App
