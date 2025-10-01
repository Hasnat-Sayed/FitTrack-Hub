import React from 'react';
import PricingFeature from './PricingFeature';


const PricingCard = ({ pricing }) => {
    const { name, price, description, features } = pricing;
    return (
        <div className='flex flex-col border border-gray-300 rounded-lg p-4 shadow-lg hover:scale-[1.01] transition-transform duration-200'>
            {/* card header */}
            <div className='border-b-2'>
                <h1 className="text-5xl my-3">{name}</h1>
                <h4 className='text-3xl'>{price}</h4>
                <p className='my-3'>{description}</p>
                <button className="btn btn-neutral w-full my-4">Subscribe</button>
            </div>
            
            {/* card body */}
            
            <div className='bg-slate-200 p-4 rounded-lg mt-6 text-left flex-1'>
                <p className='text-xl font-extrabold'>Features:</p>
                {
                    features.map((feature, index) => <PricingFeature
                        key={index}
                        feature={feature}></PricingFeature>)
                }
            </div>
            
        </div>
    );
};

export default PricingCard;