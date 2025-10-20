import React, { Suspense } from 'react';
import Categories from '../component/Categories';

const LeftAside = () => {
    return (
        <div>
          <Suspense fallback={<p>loding....</p>}>
              <Categories></Categories>
          </Suspense>
        </div>
    );
};

export default LeftAside;