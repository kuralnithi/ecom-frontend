import React from 'react'
import Layout from '../layouts/layout'
import Header from '../layouts/Header'
import Footer from '../layouts/Footer'
import Sidebar from '../layouts/Sidebar'
import ProductView from '../components/ProductView'


const ProductsViewPage = () => {
  return (
    <>
    <Layout>
    <Sidebar/>
    <Header />
    <ProductView/>  
    <Footer />
    </Layout>
        </>
  )
}

export default ProductsViewPage
