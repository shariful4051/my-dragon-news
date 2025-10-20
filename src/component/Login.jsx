
import Navbar from './Navbar';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../AuthContext';
import { use } from 'react';


const Login = () => {
 
    const{loginUser,user} =use(AuthContext)
 const location=useLocation()
 //console.log(location);
  const navigate= useNavigate()


  
    const handleLogin=(e)=>{


    
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;

      
        
        loginUser(email,password)
        .then(result=>{
          console.log(result.user);
          alert('Login successfullu!!!..')
          navigate(location.state ||'/')
          e.target.reset()
        })
        .catch(error=>{
          alert(error.message)
        })


    }
    return (

     <div className='w-11/12 mx-auto'>
       <div className='w-11/12 mx-auto'> <Navbar></Navbar></div>
    <div className="card bg-base-100 w-11/12 mx-auto max-w-sm shrink-0 shadow-2xl  ">
      <div className="card-body">
         <h1 className="text-5xl font-bold">Login now!</h1>
       <form onSubmit={handleLogin}>
         <fieldset className="fieldset">
            {/* email */}
          <label className="label">Email</label>
          <input  type="email" name="email" className="input" placeholder="Email" />
          {/* password */}
          <label className="label">Password</label>
          <input type="password" name="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
       </form>
       <p>Dont have an account?please</p>
       <Link to='/register' className='btn btn-primary'>Register Account</Link>
      </div>
    </div>
    </div>
  
    );
};

export default Login;