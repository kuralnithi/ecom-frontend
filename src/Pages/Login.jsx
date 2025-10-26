import React from 'react'
import Layout from '../layouts/layout'
import Header from '../layouts/Header'
import Footer from '../layouts/Footer'
import Login from '../components/userlogin/Login'
import BeforeLoginLayout from '../layouts/beforeLoginLayOut'

const LoginPage = () => {
    return (
        <>
    <BeforeLoginLayout>
    <Login />
    <Footer />
    </BeforeLoginLayout>
    </>
      
  )
}

export default LoginPage
