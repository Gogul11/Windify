import React from 'react';

const Loader = () => {
    return (
        <div className='h-full w-full fixed inset-0 z-50 backdrop-blur-sm flex justify-center items-center'>
            <p className='text-2xl text-white'>Transforming...</p>
        </div>
    );
}

export default Loader;
