
import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from './NewsCard';

const CategoriesNews = () => {
    const {id} =useParams()
    const data = useLoaderData();
    const [categoryNews,setCategoryNews] = useState([])
    //console.log(data);
    useEffect(()=>{
        if(id=='0'){
           setCategoryNews(data) 
        }else if(id=='1'){
            const todayNews = data.filter(news=>news.others.is_today_pick==true)
            setCategoryNews(todayNews)
        }else{
            const filteredNews = data.filter(news=>news.category_id==id)
            setCategoryNews(filteredNews)
        }
    },[data,id])
    return (
        <div>
            <h1 className='font-bold text-center mb-7'>Total News Found <span className='text-secondary'>({categoryNews.length})</span></h1>
            <div className='grid grid-cols-1 gap-11'>
                {
                    categoryNews.map(news=><NewsCard key={news.id} news={news}></NewsCard>)
                }
            </div>
        </div>
    );
};

export default CategoriesNews;