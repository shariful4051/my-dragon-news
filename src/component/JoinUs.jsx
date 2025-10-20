import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const JoinUs = () => {
    return (
        <div className='flex flex-col '>
            <h1 className='font-bold mb-4'>Join Us</h1>
            <button className='btn w-full justify-start'><FaFacebookF /> Facebook</button>
            <button className='btn w-full justify-start'><FaTwitter></FaTwitter>Twitter</button>
            <button className='btn w-full justify-start'><FaInstagram></FaInstagram>Instagram</button>

        </div>
    );
};

export default JoinUs;