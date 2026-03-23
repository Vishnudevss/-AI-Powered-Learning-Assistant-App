import React from 'react'
import { Outlet, replace } from 'react-router-dom';
import Applayout from '../layout/Applayout';
import { useAuth } from '../../context/Authcontext';
import { Navigate } from 'react-router-dom';
const ProtectedRoute = () => {
    
    const {isAuthenticated,isLoading}=useAuth()
   

    if (isLoading) {
        return (
            <div>
                <p>Loading.....</p>
            </div>
        )
    }

    return isAuthenticated ? (
        <Applayout>
            <Outlet/>
        </Applayout>
    ):
    (
        <Navigate to="/login" replace/>
    );

}

export default ProtectedRoute