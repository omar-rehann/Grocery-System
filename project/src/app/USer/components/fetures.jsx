function Fetures(){
    return(
        <>
        <div className="fetures  p-5 mt-3 ">
           
<div className="boxes grid  md:grid-cols-3 gap-5 mx-auto max-w-7xl px-4 py-12">

  {/* Free Delivery */}
  <div className="box bg-white shadow-lg rounded-xl text-center p-5 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <img src="/fetures/f1.png" alt="Free Delivery" className="mx-auto w-full max-w-[120px] h-[100px] object-contain" />
    <h4 className="mt-4 text-sm font-bold text-green-700 bg-green-50 py-2 px-3 rounded-lg">
      Free Delivery
    </h4>
    <p className="text-gray-500 text-xs mt-3">
      Free delivery on your orders.
    </p>
  </div>

  {/* Online Order */}
  <div className="box bg-white shadow-lg rounded-xl text-center p-5 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <img src="/fetures/f1.png" alt="Online Order" className="mx-auto w-full max-w-[120px] h-[100px] object-contain" />
    <h4 className="mt-4 text-sm font-bold text-blue-700 bg-blue-50 py-2 px-3 rounded-lg">
      Online Order
    </h4>
    <p className="text-gray-500 text-xs mt-3">
      Easy and secure online shopping.
    </p>
  </div>

  {/* Save Money */}
  <div className="box bg-white shadow-lg rounded-xl text-center p-5 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <img src="/fetures/f2.png" alt="Save Money" className="mx-auto w-full max-w-[120px] h-[100px] object-contain" />
    <h4 className="mt-4 text-sm font-bold text-orange-700 bg-orange-50 py-2 px-3 rounded-lg">
      Save Money
    </h4>
    <p className="text-gray-500 text-xs mt-3">
      Enjoy the best prices every day.
    </p>
  </div>

  {/* Promotions */}
  <div className="box bg-white shadow-lg rounded-xl text-center p-5 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <img src="/fetures/f3.png" alt="Promotions" className="mx-auto w-full max-w-[120px] h-[100px] object-contain" />
    <h4 className="mt-4 text-sm font-bold text-purple-700 bg-purple-50 py-2 px-3 rounded-lg">
      Promotions
    </h4>
    <p className="text-gray-500 text-xs mt-3">
      Special offers and exclusive deals.
    </p>
  </div>

  {/* Happy Sell */}
  <div className="box bg-white shadow-lg rounded-xl text-center p-5 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <img src="/fetures/f4.png" alt="Happy Shopping" className="mx-auto w-full max-w-[120px] h-[100px] object-contain" />
    <h4 className="mt-4 text-sm font-bold text-pink-700 bg-pink-50 py-2 px-3 rounded-lg">
      Happy Shopping
    </h4>
    <p className="text-gray-500 text-xs mt-3">
      A better shopping experience.
    </p>
  </div>

  {/* 24/7 Support */}
  <div className="box bg-white shadow-lg rounded-xl text-center p-5 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <img src="/fetures/f5.png" alt="24/7 Support" className="mx-auto w-full max-w-[120px] h-[100px] object-contain" />
    <h4 className="mt-4 text-sm font-bold text-teal-700 bg-teal-50 py-2 px-3 rounded-lg">
      24/7 Support
    </h4>
    <p className="text-gray-500 text-xs mt-3">
      We are always here to help you.
    </p>
  </div>

</div>

        </div>
        
        </>
    )
}
export default Fetures