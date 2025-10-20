import React from 'react';
import { Link } from 'react-router';

const NewsCardDetails = ({news}) => {
    const{title,image_url,details,category_id}=news;
    return (
        <div>
            <h1>News Details</h1>

            <div>
                <img src={image_url} alt="" />
                <p>{title}</p>
                <p>{details}</p>
                <Link to={`/categories/${category_id}`} className='btn btn-secondary'>Go Back Category News</Link>
            </div>
            
        </div>
    );
};

export default NewsCardDetails;