import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext';

export default function ProtectedRoute({children}) {
    // const [isLogged, setIsLogged] = useState(localStorage.getItem('token') !=null)
    const {isLogged, setIsLogged}= useContext(AuthContext);
     return  isLogged ? children : <Navigate to="/login"/>
  
}
