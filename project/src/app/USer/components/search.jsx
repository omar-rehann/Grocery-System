import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function Search(){
    return(
        <>
        <div className="search p-4">
            <div className="header mb-4 p-4 rounded  bg-white rounded-xl p-4  border border-gray-900 shadow hover:shadow-lg transition bg-white-400  w-100 px-4 mb-8 ">
                 <Form className="d-flex mt-3">
      <Form.Control
        type="search"
        placeholder="Search Products..."
        className="me-2"
        aria-label="Search"
      />
      <Button variant="outline-success">
        Search
      </Button>
    </Form>


            </div>
            <div className="content">
                <div className="products grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

    {/* Product 1 - Salmon Fish (20% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-20%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/fish.webp" alt="Salmon Fish" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Fresh Seafood</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Salmon Fish</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$40.00</h5>
                <span className="text-sm text-gray-400 line-through">$50.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 2 - Potato Chips (10% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-10%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/product-chips-1 (1).png" alt="Potato Chips" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Snacks</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Potato Chips</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$18.00</h5>
                <span className="text-sm text-gray-400 line-through">$20.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 3 - Classic Chips (10% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-10%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/product-chips-2.png" alt="Classic Chips" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Snacks</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Classic Chips</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$22.50</h5>
                <span className="text-sm text-gray-400 line-through">$25.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 4 - Spicy Chips (20% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-20%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/product-chips-4.png" alt="Spicy Chips" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Snacks</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Spicy Chips</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$24.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 5 - Fresh Nuts (10% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-10%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/nuts.avif" alt="Fresh Nuts" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Snacks</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Fresh Nuts</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$27.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 6 - Mixed Nuts (20% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-20%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/nuts1.avif" alt="Mixed Nuts" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Snacks</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Mixed Nuts</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$24.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 7 - Mango Juice (10% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-10%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/mango.jpg" alt="Mango Juice" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Beverages</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Fresh Mango Juice</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$27.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 8 - Apple Juice (20% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-20%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/apple.jpg" alt="Apple Juice" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Beverages</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Fresh Apple Juice</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$24.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 9 - Lemonade (10% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-10%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/lemonada.jpg" alt="Fresh Lemonade" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Beverages</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Fresh Lemonade</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$27.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 10 - Green Pepper (20% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-20%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/papper.avif" alt="Green Bell Pepper" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Vegetables</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Green Bell Pepper</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$24.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 11 - Red Pepper (10% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-10%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/redpapper.avif" alt="Red Bell Pepper" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Vegetables</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Red Bell Pepper</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$27.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>


    {/* Product 12 - Salmon Salad (20% off) */}
    <div className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4">
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-20%</span>
        <div className="image  rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/popular/salad.avif" alt="Fresh Salmon Salad" className="w-full h-40 object-contain group-hover:scale-110 transition duration-300" />
        </div>

        <div className="text mt-4">
            <span className="text-xs text-green-600 font-medium">Fresh Food</span>
            <h4 className="text-lg font-bold text-gray-800 mt-1">Fresh Salmon Salad</h4>
            <div className="flex items-baseline gap-2 mt-2">
                <h5 className="text-xl font-bold text-green-600">$24.00</h5>
                <span className="text-sm text-gray-400 line-through">$30.00</span>
            </div>
        </div>

        <div className="count flex items-center justify-center gap-5 mt-4">
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
            <h6 className="font-semibold text-gray-800 text-base">1</h6>
            <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
        </div>

        <div className="but mt-auto pt-4">
            <button className="w-full bg-[#16A34A] text-white py-3 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">Add to Cart</button>
        </div>
    </div>

</div>
            </div>

        </div>
        </>
    )
}
export default Search