import React from 'react'
import Layout from '../layouts/layout'
import Header from '../layouts/Header'
import Footer from '../layouts/Footer'
import Sidebar from '../layouts/Sidebar'
import Addupdateproduct from '../components/Addupdateproduct'


const AddupdateProductPage = () => {
  return (
    <>
    <Layout>
    <Sidebar/>
    <Header />
    <Addupdateproduct/>  
    <Footer />
    </Layout>
        </>
  )
}

export default AddupdateProductPage
