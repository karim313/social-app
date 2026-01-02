import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './Layouts/MainLayout'
import FeedPage from './Pages/FeedPage'
import PostDetails from './Pages/PostDetails'
import Profile from './Pages/Profile'
import NotFound from './Pages/NotFound'
import AuthLayout from './Layouts/AuthLayout'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ProtectedRoute from './Components/ProtectedRoute'
import ProtectedAuth from './Components/ProtectedAuth'

function App() {
  const router = createBrowserRouter([
    {path:'',element:<MainLayout/>,children:[
      {index:true,element:<ProtectedRoute><FeedPage/></ProtectedRoute>},
      {path:'post-details/:id',element:<ProtectedRoute><PostDetails/></ProtectedRoute>},
      {path:'profile',element:<ProtectedRoute><Profile/></ProtectedRoute>},
      {path:'*',element:<NotFound/>}
    ]},
    {path:'',element:<AuthLayout/>,children:[
      {path:'login',element:<ProtectedAuth><Login/></ProtectedAuth>},
      {path:'register',element:<ProtectedAuth><Register/></ProtectedAuth>},
      {path:'*',element:<NotFound/>}
    ]}
  ])
  return (
    <>
    <RouterProvider router={router}/>
  </>
  )
}

export default App
