function Blog(){
    return(
        <>

<section className="py-20 px-6 bg-gray-50">
    <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-[#16A34A] text-xs font-bold tracking-[0.25em] uppercase mb-4">
                <span className="w-8 h-px bg-[#16A34A]"></span>
                Our Blog
                <span className="w-8 h-px bg-[#16A34A]"></span>
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Latest News & Articles
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto leading-7">
                Discover healthy eating tips, fresh food ideas, and simple recipes
                to make your everyday life healthier and easier.
            </p>
        </div>

        {/* Blog Cards */}
<div className="grid md:grid-cols-3 gap-8">

    {/* Blog 1 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80" alt="Healthy Fresh Salad" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Healthy Food</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 20, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>5 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">5 Simple Tips for a Healthier Lifestyle</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Discover simple ways to improve your daily diet with fresh fruits, vegetables, and healthy food choices.</p>
        </div>
    </div>

    {/* Blog 2 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80" alt="Fresh Fruits and Vegetables" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Fresh Products</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 18, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>4 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">How to Choose the Freshest Fruits & Vegetables</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Learn how to identify fresh produce and choose the best ingredients for your meals every day.</p>
        </div>
    </div>

    {/* Blog 3 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop&q=80" alt="Healthy Food Preparation" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Recipes</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 15, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>6 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Easy & Delicious Meals You Can Make at Home</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Explore easy recipes using everyday grocery ingredients to prepare delicious meals for the whole family.</p>
        </div>
    </div>

    {/* Blog 4 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=80" alt="Healthy Bowl" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Healthy Food</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 12, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>5 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Build the Perfect Healthy Bowl in Minutes</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">A simple guide to combining grains, greens, and protein for a balanced and satisfying meal.</p>
        </div>
    </div>

    {/* Blog 5 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop&q=80" alt="Meal Planning" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Tips</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 10, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>4 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Smart Meal Planning for a Busy Week</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Save time and money by planning your weekly meals and shopping list ahead of time.</p>
        </div>
    </div>

    {/* Blog 6 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80" alt="Family Dinner" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Recipes</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 08, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>7 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Quick Family Dinners Ready in 30 Minutes</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Tasty and practical dinner ideas that bring the whole family to the table without the stress.</p>
        </div>
    </div>

    {/* Blog 7 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1493770348161-369560ae357d?w=800&auto=format&fit=crop&q=80" alt="Healthy Breakfast" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Breakfast</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 05, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>3 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Energizing Breakfast Ideas to Start Your Day</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Kick-start your morning with nutritious breakfast options that keep you full and focused.</p>
        </div>
    </div>

    {/* Blog 8 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80" alt="Fresh Salad Bowl" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Healthy Food</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Nov 03, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>5 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Creative Salads That Are Never Boring</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Try new dressings, toppings, and combinations to make every salad exciting and delicious.</p>
        </div>
    </div>

    {/* Blog 9 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&auto=format&fit=crop&q=80" alt="Homemade Pasta" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Recipes</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Oct 30, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>6 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Homemade Pasta Dishes Everyone Will Love</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Simple pasta recipes using pantry staples and fresh ingredients for a comforting meal.</p>
        </div>
    </div>

    {/* Blog 10 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop&q=80" alt="Weekend Pancakes" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Breakfast</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Oct 27, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>4 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Fluffy Weekend Pancakes with Fresh Fruit</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Make your weekend special with light, fluffy pancakes topped with seasonal fruits.</p>
        </div>
    </div>

    {/* Blog 11 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80" alt="Homemade Pizza" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Recipes</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Oct 24, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>8 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Make Restaurant-Style Pizza at Home</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Learn the secrets to a crispy crust and flavorful toppings using simple kitchen tools.</p>
        </div>
    </div>

    {/* Blog 12 */}
    <div className="blog-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=800&auto=format&fit=crop&q=80" alt="Grocery Shopping" className="w-full h-60 object-cover group-hover:scale-110 transition duration-500" />
            <span className="absolute top-4 left-4 bg-[#16A34A] text-white text-xs font-semibold px-4 py-2 rounded-full">Tips</span>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span><i className="fa-regular fa-calendar mr-2"></i>Oct 20, 2026</span>
                <span><i className="fa-regular fa-clock mr-2"></i>5 Min Read</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#16A34A] transition">Grocery Shopping Tips to Save Money</h3>
            <p className="text-gray-500 text-sm leading-7 mb-5">Practical habits that help you buy fresh, quality products while keeping your budget in check.</p>
        </div>
    </div>

</div>
       

    </div>
</section>

        </>
    )
}
export default Blog