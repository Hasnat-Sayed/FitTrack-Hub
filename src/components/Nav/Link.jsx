import React from 'react';

const Link = ({route}) => {
    return (
        <li className='px-4 lg:px-2 lg:mr-7 hover:bg-slate-500 hover:text-white rounded-sm'>
            <a href={route.path}>{route.name}</a>
        </li>
    );
};

export default Link;