import React from 'react'
import Navbar from '../componet/Navbar'

const about = () => {
    return (
        <>
            <Navbar />
            <h1 className='text-3xl font-bold underline'>
                <section className="text-gray-600 body-font">
          <h1 className="text-3xl font-bold text-center text-pink-600 mb-12">Our Beauty Collection </h1>
          <div className="container px-5 py-24 mx-auto">
            <div className="flex flex-wrap -mx-4 -mb-10 text-center">
              <div className="sm:w-1/2 mb-10 px-4">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img alt="content" className="object-cover object-center h-100 w-full" src="imag/fnjd.jpg"></img>
                </div>
                <h2 className="title-font text-2xl font-medium text-gray-900 mt-6 mb-3">Premium Beauty Care Products</h2>
                <p className="leading-relaxed text-base">Discover our exclusive collection of skincare, haircare, and beauty essentials. Experience natural beauty, healthy glowing skin, and complete self-care with our premium beauty products.</p>
              </div>
              <div className="sm:w-1/2 mb-10 px-4">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img alt="content" className="object-cover object-center h-full w-full" src="imag/hero.jpg"></img>
                </div>
                <h2 className="title-font text-2xl font-medium text-gray-900 mt-6 mb-3">Natural Skin Care</h2>
                <p className="leading-relaxed text-base">Give your skin the love it deserves with our nourishing skincareessentials. Enjoy healthy, soft and glowing skin with our carefullyselected beauty care products.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="text-gray-600 body-font">
          <div className="container px-5 py-24 mx-auto flex flex-wrap">
            <div className="lg:w-2/3 mx-auto">
              <div className="flex flex-wrap w-full bg-gray-100 py-32 px-10 relative mb-4">
                <img alt="gallery" className="w-full object-cover h-full object-center block opacity-25 absolute inset-0" src="imag/d.jpg"></img>
                <div className="text-center relative z-10 w-full">
                  <h2 className="text-2xl text-gray-900 font-medium title-font mb-2">Premium Beauty Collection</h2>
                  <p className="leading-relaxed"> Discover our exclusive beauty products for healthy glowing skin,
                    silky hair and a naturally beautiful look. Give yourself the
                    care and confidence you deserve..</p>
                  <a className="mt-3 text-indigo-500 inline-flex items-center">Explore Collection →</a>
                </div>
              </div>
              <div className="flex flex-wrap -mx-2">
                <div className="px-2 w-1/2">
                  <div className="flex flex-wrap w-full bg-gray-100 sm:py-24 py-16 sm:px-10 px-6 relative">
                    <img alt="gallery" className="w-full object-cover h-full object-center block opacity-25 absolute inset-0" src="imag/e.jpg"></img>
                    <div className="text-center relative z-10 w-full">
                      <h2 className="text-2xl text-gray-900 font-medium title-font mb-2">Premium Beauty Collection</h2>
                      <p className="leading-relaxed"> Discover our exclusive beauty products for healthy glowing skin,
                        silky hair and a naturally beautiful look. Give yourself the
                        care and confidence you deserve..</p>
                      <a className="mt-3 text-indigo-500 inline-flex items-center">Explore Collection →</a>
                    </div>
                  </div>
                </div>
                <div className="px-2 w-1/2">
                  <div className="flex flex-wrap w-full bg-gray-100 sm:py-24 py-16 sm:px-10 px-6 relative">
                    <img alt="gallery" className="w-full object-cover h-full object-center block opacity-25 absolute inset-0" src="imag/f.jpg"></img>
                    <div className="text-center relative z-10 w-full">
                      <h2 className="text-2xl text-gray-900 font-medium title-font mb-2">Premium Beauty Collection</h2>
                      <p className="leading-relaxed"> Discover our exclusive beauty products for healthy glowing skin,
                        silky hair and a naturally beautiful look. Give yourself the
                        care and confidence you deserve..</p>
                      <a className="mt-3 text-indigo-500 inline-flex items-center">Explore Collection →</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <footer className="bg-gray-900 text-white text-center p-8">
                <h2 className="text-xl font-bold text-pink-400">
                    Beauty Care
                </h2>
                <p className="mt-3 text-gray-400">
                    © 2026 Beauty Care. All Rights Reserved.
                </p>
            </footer>
            </h1>
        </>
    )
}

export default about