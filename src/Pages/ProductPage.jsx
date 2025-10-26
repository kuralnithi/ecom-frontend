import React from 'react'
import Layout from '../layouts/layout'
import Header from '../layouts/Header'
import Footer from '../layouts/Footer'
import ProductPage from '../components/ProductPage'
import Sidebar from '../layouts/Sidebar'

const ProductsPage = () => {
  return (
    <>
    <Layout>
      <Sidebar/>
    <Header />
    <ProductPage/>  
    <Footer />
    </Layout>
    </>
  )
}

export default ProductsPage
