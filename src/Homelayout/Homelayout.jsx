import React, { use } from 'react';
import Header from '../component/Header';
import LatestNews from '../component/LatestNews';
import Navbar from '../component/Navbar';
import LeftAside from '../main/LeftAside';
import { Outlet, useNavigation } from 'react-router';
import RightAside from '../main/RightAside';
import { AuthContext } from '../AuthContext';
import Loding from '../component/Loding';

const Homelayout = () => {
    const{loding}=use(AuthContext)
    const {state}=useNavigation()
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
                <div className="left col-span-3 sticky top-0 h-fit">
                    <aside>
                       <LeftAside></LeftAside> 
                    </aside>
                </div>

                <div className="middle col-span-6">
                    {
                        state=="loding"?<Loding></Loding>:<Outlet></Outlet>
                    }
                    
                </div>

                <div className="right col-span-3 sticky top-0 h-fit">
                    <RightAside></RightAside>
                </div>
            </main>
        </div>
    );
};

export default Homelayout;