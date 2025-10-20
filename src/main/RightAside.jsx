import React from 'react';
import SocialLogIn from '../component/SocialLogIn';
import JoinUs from '../component/JoinUs';

const RightAside = () => {
    return (
        <div className='space-y-7'>
            <SocialLogIn></SocialLogIn>
            <JoinUs></JoinUs>
        </div>
    );
};

export default RightAside;