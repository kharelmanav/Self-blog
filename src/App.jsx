import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import User from './Components/User'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Blogs from './Components/Blogs/Blogs'
import Contact from './Components/Contact/Contact'
import Layout from './Components/Layout/Layout'
import Footer from './Components/Footer/Footer'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/contact', element: <Contact /> },
        { path: '/blogs', element: <Blogs /> },
        { path: '/Footer', element: <Footer /> },
        { path: '/user/:username', element: <User /> }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App

