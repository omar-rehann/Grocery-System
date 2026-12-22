export default function FeaturesGrid() {
 
return (
    <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

      {/* Feature 1 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-leaf"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">100% Fresh Products</h3>
        <p className="text-sm text-gray-500 leading-6">
          We carefully select fresh fruits, vegetables, and groceries to bring the best quality directly to your home.
        </p>
      </div>

      {/* Feature 2 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-truck-fast"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Fast Home Delivery</h3>
        <p className="text-sm text-gray-500 leading-6">
          Get your favorite groceries delivered quickly and safely right to your doorstep.
        </p>
      </div>

      {/* Feature 3 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-tags"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Best Prices & Offers</h3>
        <p className="text-sm text-gray-500 leading-6">
          Enjoy competitive prices, special discounts, and amazing deals on your everyday essentials.
        </p>
      </div>

      {/* Feature 4 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-basket-shopping"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Easy Online Shopping</h3>
        <p className="text-sm text-gray-500 leading-6">
          Browse products, add items to your cart, and complete your grocery shopping in just a few clicks.
        </p>
      </div>

      {/* Feature 5 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-shield-halved"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Secure Payments</h3>
        <p className="text-sm text-gray-500 leading-6">
          Shop with confidence using secure payment options that keep your transactions protected.
        </p>
      </div>

      {/* Feature 6 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-clock"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Flexible Delivery Time</h3>
        <p className="text-sm text-gray-500 leading-6">
          Choose a convenient delivery time that fits your daily schedule and lifestyle.
        </p>
      </div>

      {/* Feature 7 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-apple-whole"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Wide Product Selection</h3>
        <p className="text-sm text-gray-500 leading-6">
          Discover a wide range of fruits, vegetables, beverages, snacks, dairy products, and more.
        </p>
      </div>

      {/* Feature 8 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-headset"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">24/7 Customer Support</h3>
        <p className="text-sm text-gray-500 leading-6">
          Our support team is always ready to help you with orders, deliveries, and any questions.
        </p>
      </div>

      {/* Feature 9 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-rotate-left"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Easy Returns & Refunds</h3>
        <p className="text-sm text-gray-500 leading-6">
          Not satisfied with your order? Get help with eligible returns and refunds through our support team.
        </p>
      </div>

      {/* Feature 10 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-bell"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Order Notifications</h3>
        <p className="text-sm text-gray-500 leading-6">
          Stay updated with notifications about your order confirmation, preparation, and delivery status.
        </p>
      </div>

      {/* Feature 11 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-heart"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Your Favorite Products</h3>
        <p className="text-sm text-gray-500 leading-6">
          Save your favorite grocery items and easily find them whenever you want to shop again.
        </p>
      </div>

      {/* Feature 12 */}
      <div className="feature-card cursor-pointer m-2 bg-white shadow-md hover:shadow-xl rounded-2xl p-5 transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="icon text-3xl text-[#16A34A] mb-4">
          <i className="fa-solid fa-receipt"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Order Tracking</h3>
        <p className="text-sm text-gray-500 leading-6">
          Track your grocery orders and follow every step until your products arrive at your door.
        </p>
      </div>

    </div>
);

}