import React, { use } from 'react';

import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../AuthContext';

const PrivateRout = ({children}) => {
    const{user,loding}=use(AuthContext)
    const location = useLocation()
    //console.log(location);

    
    // if(loding){
    //     return <span className="loading loading-bars loading-xl"></span>
    // }
    if(user){
        return children;
    }
    return <Navigate state={location.pathname} to="/login"></Navigate>
};

export default PrivateRout;