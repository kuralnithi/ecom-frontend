import Layout from '../layouts/layout'
import Header from '../layouts/Header'
import Footer from '../layouts/Footer'
import Sidebar from '../layouts/Sidebar'
import Cart from '../components/Cart'


const CartPage = () => {
  return (
    <>
    <Layout>
    <Sidebar/>
    <Header />
    <Cart />
    <Footer />
    </Layout>
        </>
  )
}

export default CartPage
