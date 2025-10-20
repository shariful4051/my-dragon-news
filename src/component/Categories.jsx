import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoriesPromise = fetch('../categories.json').then(res=>res.json())
const Categories = () => {
    const categories = use(categoriesPromise)
   // console.log(categories);
    return (
        <div>
            <h1>Categories({categories.length}) </h1>
            <div className='grid grid-cols-1 gap-2 mt-5'>
                {
                    categories.map(category=><NavLink
                          key={category.id}
                          to={`/categories/${category.id}`}
                          className={"btn bg-base-100 border-0 hover:bg-base-200 "}
                           >{category.name}</NavLink>)
                }
            </div>
        </div>
    );
};

export default Categories;