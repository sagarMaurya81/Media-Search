import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
    return (
        <div className='flex justify-between items-center p-5 bg-(--c1)  '>
            <h2 className='font-bold text-2xl '><Link to='/'>Media Search</Link></h2>
            <div className='flex gap-3 items-center'>
                <Link className='text-base font-medium active:scale-90 bg-(--c4) text-(--c1) rounded-lg p-2' to='/'>Search</Link>
                <Link className='text-base font-medium active:scale-90 bg-(--c4) text-(--c1) rounded-lg p-2' to='/collection'>Collection</Link>
            </div>
        </div>
    )
}

export default Navbar
