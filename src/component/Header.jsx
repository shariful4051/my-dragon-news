import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex flex-col justify-center items-center'>
           <img className='w-[450px]' src={logo} alt="" /> 
           <p className='my-5 text-accent'>Journalism Without Fear or Favour</p>
           <p className='text-accent'>{format(new Date(),"EEEE, MMMM d,yyyy")}</p>
        </div>
    );
};

export default Header;