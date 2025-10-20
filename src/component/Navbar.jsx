import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userPhoto from "../assets/demo-user.png"
import { AuthContext } from '../AuthContext';




const Navbar = () => {
    const {user,logOut}=use(AuthContext)
    const handleLogOut=()=>{
        logOut()
    }
    return (
        <div className='flex justify-between items-center'>
            <div>
              
                 {user&&user.displayName}  
            </div>
            <nav className='flex gap-4 text-accent'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </nav>
            <div className="login flex gap-3">
                <img className='w-[40px] rounded-full' src={user?user.photoURL:userPhoto} alt="" />

                {
                    user?
                     <button onClick={handleLogOut} className='btn btn-primary'>Log Out</button>:
                     <Link to='/login' className='btn btn-primary'>Login</Link>
                }
               
            </div>
            
        </div>
    );
};

export default Navbar;