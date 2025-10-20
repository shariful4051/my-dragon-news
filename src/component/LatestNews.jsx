import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-4'>
            <button className='btn btn-secondary '>Latest</button>
           <Marquee className='flex gap-5'>
             <p>Lorem ipsum dolor sit amet.</p>
             <p>Lorem ipsum dolor sit amet.</p>
             <p>Lorem ipsum dolor sit amet.</p>
           </Marquee>
        </div>
    );
};

export default LatestNews;