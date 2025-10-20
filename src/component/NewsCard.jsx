import React from 'react';
import { Link } from 'react-router';

const NewsCard = ({news}) => {
    const {thumbnail_url,title,details,id} = news;
    return (
        <div>
            <img className='w-full rounded-4xl' src={thumbnail_url} alt="" />
            <p>{title}</p>
           <div>
          {
            details.length>100?<>{details.slice(0,100)} ... <Link to={`/newsDetails/${id}`} className='btn btn-secondary'>Read More</Link></>:details
          }
           </div>
        </div>
    );
};

export default NewsCard;