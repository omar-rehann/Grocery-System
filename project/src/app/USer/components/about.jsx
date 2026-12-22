import Image from "next/image";

function About() {
  const stats = [
    { value: "15+", label: "Years of Experience" },
    { value: "50+", label: "Specialist Doctors" },
    { value: "20k+", label: "Happy Patients" },
  ];

  return (
   
<section className="py-24 bg-white">
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Content - Left */}
        <div>
            <span className="inline-flex items-center gap-2 text-green-600 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                <span className="w-8 h-px bg-green-600"></span>
                About Us
            </span>

            <h2 className="text-4xl md:text-5xl leading-tight text-gray-900 mb-6">
                Fresh groceries
                <br />
                delivered to your door.
            </h2>

            <p className="text-gray-600 text-base leading-7 mb-4">
                We believe that fresh food is the foundation of a healthy
                lifestyle. That's why we bring you carefully selected
                fruits, vegetables, dairy products, and everyday essentials
                with quality you can trust.
            </p>

            <p className="text-gray-600 text-base leading-7 mb-8">
                From fresh farm produce to your favorite grocery products,
                we make shopping simple, convenient, and affordable.
                Our mission is to make fresh and healthy food accessible
                to every home.
            </p>

            <button className="bg-[#16A34A] text-white px-7 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-[#15803D] transition-colors duration-300">
                Shop Now
            </button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">

                <div>
                    <p className="text-3xl font-bold text-[#16A34A] mb-1">
                        5K+
                    </p>
                    <p className="text-gray-500 text-xs leading-5">
                        Happy Customers
                    </p>
                </div>

                <div>
                    <p className="text-3xl font-bold text-[#16A34A] mb-1">
                        1K+
                    </p>
                    <p className="text-gray-500 text-xs leading-5">
                        Fresh Products
                    </p>
                </div>

                <div>
                    <p className="text-3xl font-bold text-[#16A34A] mb-1">
                        24/7
                    </p>
                    <p className="text-gray-500 text-xs leading-5">
                        Customer Support
                    </p>
                </div>

            </div>
        </div>

        {/* Image - Right */}
        <div className="relative">

            <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80"
                    alt="Fresh fruits and vegetables in grocery store"
                    className="object-cover w-full h-full"
                />
            </div>

            {/* Accent frame */}
            <div className="hidden md:block absolute -bottom-6 -right-6 w-2/3 h-2/3 border-2 border-[#16A34A] rounded-[2rem] -z-10"></div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 left-6 bg-[#16A34A] text-white rounded-2xl px-6 py-4 shadow-xl flex items-center gap-3">

                <i className="fa-solid fa-leaf text-white text-2xl"></i>

                <div>
                    <p className="text-sm font-semibold leading-4">
                        100% Fresh
                    </p>
                    <p className="text-xs text-green-100 leading-4">
                        Quality You Can Trust
                    </p>
                </div>

            </div>
        </div>

    </div>
</section>

  );
}

export default About;