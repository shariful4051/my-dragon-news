import React, {  useEffect, useState } from 'react';
import Header from './Header';
import LatestNews from './LatestNews';
import Navbar from './Navbar';
import RightAside from '../main/RightAside';

import NewsCardDetails from './NewsCardDetails';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
    const {id}= useParams()
    const data = useLoaderData()
    const[news,setNews] =useState({})
    useEffect(()=>{
        const findNews = data.find(singleNews=>singleNews.id==id)
        setNews(findNews)
    },[data,id])

    
    return (
       <div>
            <header className='w-11/12 mx-auto'>
               <section> 
                <Header></Header>
                </section>

               <section className='my-10'>
                <LatestNews></LatestNews>
                </section>

               <nav>
                <Navbar></Navbar>
               </nav>
            </header>
            <main className='w-11/12 mx-auto grid grid-cols-12 gap-6'>
            <div className='col-span-9'>
                <NewsCardDetails news={news}></NewsCardDetails>
            </div>
                

                <div className="right col-span-3">
                    <RightAside></RightAside>
                </div>
            </main>
        </div>
    );
};

export default NewsDetails;

