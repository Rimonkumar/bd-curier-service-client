import React from 'react';
import flogo from '../../../assets/logo.png'
const Logo = () => {
    return (
        <div className='flex items-end'>
            <img className='mb-2'  src={flogo} alt="" />
            <p className='text-3xl -ml-2 font-extrabold'>BD Curier</p>
        </div>
    );
};

export default Logo;