import Navbar from "../componet/Navbar"
import Footer from "../componet/Footer"
const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <section className="text-gray-600 body-font">
          <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
            <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
              <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">Beauty Begins With Self-Care</h1>
              <p className="mb-8 leading-relaxed">At Beauty Care, we believe everyone deserves healthy, glowing and beautiful skin. Our mission is to provide quality beauty products and services that help you feel confident and beautiful every day..</p>
              <div className="flex w-full md:justify-start justify-center items-end">
                <div className="relative mr-4 md:w-full lg:w-full xl:w-1/2 w-2/4">
                  <label for="hero-field" className="leading-7 text-sm text-gray-600">Placeholder</label>
                  <input type="text" id="hero-field" name="hero-field" className="w-full bg-gray-100 rounded border bg-opacity-50 border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:bg-transparent focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                </div>
                <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Learn More</button>
              </div>
              <p className="text-sm mt-2 text-gray-500 mb-8 w-full">Neutra shabby chic ramps, viral fixie.</p>
              <div className="flex lg:flex-row md:flex-col">
              </div>
            </div>
            <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
              <img className="object-cover object-center rounded" alt="hero" src="imag/aS.jpg"></img>
            </div>
          </div>
        </section>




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



        <section id="home" className="text-gray-600 body-font bg-pink-50">
          <div className="container px-5 py-24 mx-auto">
            <div className="flex flex-col text-center w-full mb-12">
              <h1 className="sm:text-4xl text-3xl font-bold mb-4 text-pink-600">Join Our Beauty Care Community</h1>
              <p className="lg:w-2/3 mx-auto leading-relaxed text-base"> Get beauty tips, skincare updates and exclusive offers. Subscribe to stay beautiful and confident. </p>
            </div>
            <form
              className="flex lg:w-2/3 w-full sm:flex-row flex-col mx-auto gap-4 items-end"
            >

              <div className="relative flex-grow w-full">
                <label htmlFor="full-name" className="leading-7 text-sm text-gray-600">
                  Full Name
                </label>

                <input
                  type="text"
                  id="full-name"
                  name="full-name"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-2 px-3 leading-8"
                />
              </div>

              <div className="relative flex-grow w-full">
                <label htmlFor="email" className="leading-7 text-sm text-gray-600">
                  Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-2 px-3 leading-8"
                />
              </div>

              <button
                type="submit"
                className="text-white bg-pink-500 py-3 px-8 hover:bg-pink-600 rounded-lg text-lg" >Subscribe
              </button>

            </form>
          </div>
        </section>


        <section className="text-gray-600 body-font">
          <div className="container px-5 py-24 mx-auto">
            <div className="flex flex-col text-center w-full mb-20">
              <h1 className="text-2xl font-medium title-font mb-4 text-gray-900 tracking-widest">Our Services</h1>
              <p className="lg:w-2/3 mx-auto leading-relaxed text-base"> Experience the beauty of healthy, glowing skin with our exclusivecollection of skincare, haircare and beauty essentials. Love yourself, care for yourself and shine every day!</p>
            </div>
            <div className="flex flex-wrap -m-4">
              <div className="p-4 lg:w-1/2">
                <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                  <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="imag/makep.jpg"></img>
                  <div className="flex-grow sm:pl-8">
                    <h2 className="title-font font-medium text-lg text-gray-900">makep</h2>
                    <h3 className="text-gray-500 mb-3">Skincare Specialist</h3>
                    <p className="mb-4"> Discover the perfect beauty routine with our skincare essentials. Nourish your skin, maintain a healthy glow and enjoy everyday self-care.</p>
                  </div>
                </div>
              </div>
              <div className="p-4 lg:w-1/2">
                <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                  <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="imag/prin.jpg"></img>
                  <div className="flex-grow sm:pl-8">
                    <h2 className="title-font font-medium text-lg text-gray-900">Nail Care</h2>
                    <h3 className="text-gray-500 mb-3"> Beauty & Nail Specialist</h3>
                    <p className="mb-4">Give your nails the care they deserve! Enjoy beautiful nail treatments, stylish nail art and professional nail careservices for a flawless and elegant look.</p>
                  </div>
                </div>
              </div>
              <div className="p-4 lg:w-1/2">
                <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                  <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="imag/pr.jpg"></img>
                  <div className="flex-grow sm:pl-8">
                    <h2 className="title-font font-medium text-lg text-gray-900">Facial Treatment</h2>
                    <h3 className="text-gray-500 mb-3">Beauty & Skincare Expert</h3>
                    <p className="mb-4"> Explore our amazing collection of beauty and skincare products. Get healthy, glowing skin with our quality beauty essentials and discover the perfect care for your skin.</p>
                  </div>
                </div>
              </div>
              <div className="p-4 lg:w-1/2">
                <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                  <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="imag/rp.jpg"></img>
                  <div className="flex-grow sm:pl-8">
                    <h2 className="title-font font-medium text-lg text-gray-900">Hair Care</h2>
                    <h3 className="text-gray-500 mb-3">Professional Hair Stylist</h3>
                    <p className="mb-4">Give your hair the love and care it deserves! Discover ourhair care treatments and nourishing products designed tokeep your hair healthy, smooth, shiny and beautiful.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-wrap -m-4">
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/djf.jpg"></img>
        </a>
        <div class="mt-4">
            <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Hydrating Moisturizer</h3>
          
          <p class="mt-1">399.00</p>
        </div>
      </div>
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/jsdh.jpg"></img>
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Sun Protection</h3>
         
          <p class="mt-1">350.15</p>
        </div>
      </div>
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/g.jpg"></img>
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Facial Cleanser</h3>
         
          <p class="mt-1">300.00</p>
        </div>
      </div>
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/h.jpg"></img>
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Gentle Face Wash</h3>
          
          <p class="mt-1">299.40</p>
        </div>
      </div>
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/j.jpg"></img>
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Anti-Aging Serum</h3>
         
          <p class="mt-1">490.00</p>
        </div>
      </div>
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/k.jpg"></img>
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Nourishing Cream</h3>
         
          <p class="mt-1">456.15</p>
        </div>
      </div>
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/hero.jpg"></img>
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Eye Cream</h3>
         
          <p class="mt-1">300.00</p>
        </div>
      </div>
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-cover object-center w-full h-full block" src="imag/m.jpg"></img>
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1">Sun Protection</h3>
         
          <p class="mt-1">651.40</p>
        </div>
      </div>
    </div>
  </div>
</section>



      </main>
      <Footer />

    </>
  )
}

export default Home