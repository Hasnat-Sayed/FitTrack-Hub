import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

const navigationData = [
    {
        name: "Home",
        path: "/home",
        id: 1
    },
    {
        name: "About Us",
        path: "/about-us",
        id: 2
    },
    {
        name: "Services",
        path: "/services",
        id: 3
    },
    {
        name: "Contact",
        path: "/contact",
        id: 4
    },
    {
        name: "Blog",
        path: "/blog",
        id: 5
    }
];

const NavBar = () => {
    const [open, setOpen] = useState(false);
    const links = navigationData.map(route => <Link key={route.id} route={route}></Link>)

    return (
        <nav className='flex justify-between items-center p-4'>

            <span className='flex items-center justify-center' >
                <span className='md:hidden mr-4' onClick={() => setOpen(!open)}>
                    {
                        open ? <X></X> : <Menu />
                    }
                </span>

                <ul className={`md:hidden duration-500 
                    ${open ? 'top-12 left-4' : '-top-40 left-4'}
                    absolute bg-slate-300 rounded-sm space-y-1 p-2`}>
                    {links}
                </ul>

                <h3 className='text-xl font-semibold'>My Navbar</h3>
            </span>

            <ul className='hidden md:flex'>
                {
                    links
                }
            </ul>


            {/* <ul className='flex'>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blog</a></li>
            </ul> */}

            <button className='btn btn-outline'>Sign In</button>
        </nav>
    );
};

export default NavBar;