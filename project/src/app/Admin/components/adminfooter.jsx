import Link from "next/link";
export default function AdminFooter() {
  return (
     <footer className="bg-gray-900 text-white rounded-t-3xl pt-14">
      <div className="max-w-7xl mx-auto px-6">

        {/* Brand + short intro */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-gray-800">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-3xl font-bold mb-3">
              <i className="fas fa-shopping-basket text-green-500"></i>
              <span>
                Grocery<span className="text-green-500">Mart</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-7">
              Your trusted grocery store for fresh fruits, vegetables, and
              daily essentials. Quality products delivered straight to your
              doorstep.
            </p>
          </div>

          <p className="text-gray-300 text-lg font-semibold">
            Fresh every day, at your door.
          </p>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-10">

          <div className="bg-gray-800/60 border border-gray-800 rounded-2xl p-5">
            <div className="w-11 h-11 rounded-full bg-green-600/15 flex items-center justify-center mb-4">
              <i className="fas fa-clock text-green-500"></i>
            </div>
            <h3 className="text-base font-bold mb-2">Opening Hours</h3>
            <p className="text-gray-400 text-sm leading-6">Open daily</p>
            <p className="text-gray-400 text-sm leading-6">7:00 AM – 11:00 PM</p>
          </div>

          <div className="bg-gray-800/60 border border-gray-800 rounded-2xl p-5">
            <div className="w-11 h-11 rounded-full bg-green-600/15 flex items-center justify-center mb-4">
              <i className="fas fa-truck text-green-500"></i>
            </div>
            <h3 className="text-base font-bold mb-2">Delivery</h3>
            <p className="text-gray-400 text-sm leading-6">Free delivery on orders</p>
            <p className="text-gray-400 text-sm leading-6">over $30, right to your door</p>
          </div>

          <div className="bg-gray-800/60 border border-gray-800 rounded-2xl p-5">
            <div className="w-11 h-11 rounded-full bg-green-600/15 flex items-center justify-center mb-4">
              <i className="fas fa-undo text-green-500"></i>
            </div>
            <h3 className="text-base font-bold mb-2">Returns</h3>
            <p className="text-gray-400 text-sm leading-6">Easy 7-day returns</p>
            <p className="text-gray-400 text-sm leading-6">on all fresh products</p>
          </div>

          <div className="bg-gray-800/60 border border-gray-800 rounded-2xl p-5">
            <div className="w-11 h-11 rounded-full bg-green-600/15 flex items-center justify-center mb-4">
              <i className="fas fa-leaf text-green-500"></i>
            </div>
            <h3 className="text-base font-bold mb-2">Freshness</h3>
            <p className="text-gray-400 text-sm leading-6">Fruits and vegetables</p>
            <p className="text-gray-400 text-sm leading-6">restocked every day</p>
          </div>

        </div>

        {/* Contact + payment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10">

          <div>
            <h3 className="text-base font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p className="flex items-center gap-3">
                <i className="fas fa-envelope text-green-500 w-4 text-center"></i>
                <span>support@grocerymart.com</span>
              </p>
              <p className="flex items-center gap-3">
                <i className="fas fa-phone text-green-500 w-4 text-center"></i>
                <span>+20 100 000 0000</span>
              </p>
              <p className="flex items-center gap-3">
                <i className="fas fa-map-marker-alt text-green-500 w-4 text-center"></i>
                <span>123 Market Street, Cairo, Egypt</span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold mb-4">Accepted Payments</h3>
            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300">
                <i className="fab fa-cc-visa text-lg text-gray-400"></i> Visa
              </span>
              <span className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300">
                <i className="fab fa-cc-mastercard text-lg text-gray-400"></i> Mastercard
              </span>
              <span className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300">
                <i className="fab fa-cc-paypal text-lg text-gray-400"></i> PayPal
              </span>
              <span className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300">
                <i className="fas fa-money-bill-wave text-lg text-gray-400"></i> Cash on delivery
              </span>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 py-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 <span className="text-green-500 font-semibold">GroceryMart</span>
            . All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}