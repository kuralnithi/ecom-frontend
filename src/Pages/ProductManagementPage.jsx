import React from 'react'
import Layout from '../layouts/layout'
import Header from '../layouts/Header'
import Footer from '../layouts/Footer'
import Sidebar from '../layouts/Sidebar'
import ProductManagement from '../components/productManagement/ProductManagement'

const ProductManagementPage = () => {
  return (
    <>
    <Layout>
      <Sidebar/>
    <Header />
    <ProductManagement/>  
    <Footer />
    </Layout>
    </>
  )
}

export default ProductManagementPage
