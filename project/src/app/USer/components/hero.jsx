"use client"
import Button from 'react-bootstrap/Button';

function HeroSection(){
    return(
        <>

<section className="relative min-h-[550px] flex items-center justify-center overflow-hidden">

  <img
    src="https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg"
    alt="Fresh fruits and vegetables"
     className="absolute inset-0 h-full w-full object-cover rounded-bl-[40px] rounded-br-[40px]"

  />

  <div className="absolute inset-0 bg-black/50 rounded-bl-[40px] rounded-br-[40px] "></div>

  <div className="relative z-10 flex items-center justify-center px-6 py-16 text-center text-white">

    <div className="max-w-3xl rounded-2xl bg-white/10 backdrop-blur-md shadow-2xl p-8 md:p-12 border border-white/20">

      <span className="inline-block bg-green-600 text-white text-sm font-semibold px-5 py-2 rounded-full mb-5">
        <i className="fas fa-leaf mr-2"></i>
        Fresh & Healthy Everyday
      </span>

      <h1 className="text-4xl font-bold md:text-6xl leading-tight">
        Fresh Groceries <br />
        <span className="text-green-400">Delivered To Your Door</span>
      </h1>

      <p className="mt-5 text-base md:text-xl text-gray-100 leading-8">
        Discover fresh fruits, vegetables, and everyday essentials.
        Shop your favorites and enjoy quality products at the best prices.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">

        <Button
          variant="success"
          className="rounded-lg px-6 py-3 fw-semibold"
        >
          <i className="fas fa-shopping-basket mr-2"></i>
          Shop Now
        </Button>

        <Button
          variant="outline-light"
          className="rounded-lg px-6 py-3 fw-semibold"
        >
          Explore Products
        </Button>

      </div>

      <div className="flex flex-wrap justify-center gap-6 mt-9 text-sm text-gray-200">
        <span><i className="fas fa-check-circle text-green-400 mr-2"></i>100% Fresh</span>
        <span><i className="fas fa-truck text-green-400 mr-2"></i>Fast Delivery</span>
        <span><i className="fas fa-tags text-green-400 mr-2"></i>Best Prices</span>
      </div>

    </div>

  </div>
</section>

        </>
    )
}
export default HeroSection