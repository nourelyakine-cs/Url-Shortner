import { useState } from 'react'
import './App.css'
import { createBrowserRouter, Link } from 'react-router-dom'
import AppLayout from "./layouts/app-layout";
import Dashboard from './pages/dashboard';
import Landing from './pages/landing';
import Auth from './pages/auth';
import RedirectLink from './pages/redirect-link';
function App() {
  const router = createBrowserRouter([
    {
      element:  <AppLayout/>,
      children:[
        {
          path:'/',
          element: <Landing/>,
          

        },
        {
          path:'/dashboard',
          element: <Dashboard/>,
          

        },
        {
          path:'/auth',
          element: <Auth/>,
          

        },
        {
          path:'/link/:id',
          element: <Link/>,
          

        },
        {
          path:'/:id',
          element: <RedirectLink/>,
          

        }
      ]
    }
  ])

  return (
    <div className="text-2xl text-red-700 ">
      nouuur
      
    </div>
  )
}

export default App
