import React from 'react'
import { Link } from 'react-router'
const Navbar = () => {
    return (
        <>
            <header className="text-gray-600 body-font bg-white shadow-md">
                <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">

                    <Link className="flex title-font font-medium items-center text-pink-600 mb-4 md:mb-0">
                        <img src="logo.png" alt="logo" className='w-24 ' />
                        <span className="ml-3 text-xl "> Beauty Care</span>
                    </Link  >

                    <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
                        <Link to=  "/" className="mr-5 hover:text-pink-600" >Home</Link  >
                        <Link to=  "/About" className="mr-5 hover:text-pink-600">About</Link  >
                        <Link to=  "/Services" className="mr-5 hover:text-pink-600">Services</Link  >
                        <Link to=  "/Contact" className="mr-5 hover:text-pink-600">Contact</Link  >
                        <Link to=  "/Products" className="mr-5 hover:text-pink-600">Products</Link  >
                        <Link to=  "/Login" className="mr-5 hover:text-pink-600">Login</Link  >
                    </nav>

                   

                    <Link to= '/Login' ><button className="bg-pink-500 text-white py-2 px-5 rounded-full hover:bg-pink-600">Login</button></Link  >
                       

                </div>
            </header>
        </>
    )
}

export default Navbar