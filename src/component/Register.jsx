import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import Navbar from './Navbar';
import { AuthContext } from '../AuthContext';


const Register = () => {
  const{creatUser,setUser,updateUser,user}=use(AuthContext)
  const navigate = useNavigate()

   const handleRegister=(e)=>{
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;
        const name=e.target.name.value;
        const photo = e.target.photo.value;
        
        creatUser(email,password)
        .then(result=>{
          alert('create account successfullu!!!')
          const user= result.user;
          updateUser({
            displayName:name,
            photoURL:photo
          })
          .then(()=>{
            setUser({...user,displayName:name,photoURL:photo})
          })
          //console.log(result.user)
         // setUser(result.user)
         navigate('/')
        })
        .catch(error=>{
          alert(error.message)
          setUser(user)
        })

    }
    return (

     <div className='w-11/12 mx-auto'>
       <div className='w-11/12 mx-auto'> <Navbar></Navbar></div>
    <div className="card bg-base-100 w-11/12 mx-auto max-w-sm shrink-0 shadow-2xl  ">
      <div className="card-body">
         <h1 className="text-5xl font-bold">Register now!</h1>
       <form onSubmit={handleRegister}>
         <fieldset className="fieldset">
           
            {/* name */}
          <label className="label">Email</label>
          <input  type="name" name="name" className="input" placeholder="name" />
            {/* photo url */}
          <label className="label">Email</label>
          <input  type="name" name="photo" className="input" placeholder="photo" />
            {/* email */}
          <label className="label">Email</label>
          <input  type="email" name="email" className="input" placeholder="Email" />
          {/* password */}
          <label className="label">Password</label>
          <input type="password" name="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
       </form>
       <p>Have an account?please</p>
       <Link to='/login' className='btn btn-primary'>LogIn Now!</Link>
      </div>
    </div>
    </div>
  
    );
};

export default Register;