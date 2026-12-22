
"use client"
import Link from "next/link";
import { useAddsubscripe } from "@/hooks/project";
import { useState } from "react";
import Swal from "sweetalert2";
function Footer() {
  
      const { mutate } = useAddsubscripe();
      const[email,setemail]=useState('');
      
        const handleSubmit = (e) => {
                   e.preventDefault();
                     const userid = (localStorage.getItem("iduser"));
       console.log("user id:", userid);
        if (!userid) {
               Swal.fire("Error", "Please login first", "error");
               return;
           }
       
                    const data={
               email,
               userid
           }
                   mutate(data, {
                     onSuccess: (data) => {
                        Swal.fire({
                               icon: "success",
                           title: " Successfully Subscripe!",
               text: "The service has been added successfully.",
                               confirmButtonColor: "#0F6E56",
                             })
                             setemail('');
                     },
                     onError: (error) => {
                       Swal.fire({
                         icon: "error",
                         title: "Subscripe failed !",
                         text: error.response?.data?.message || error.message,
                         confirmButtonColor: "#0F6E56",
                       });
                     },
                   });
                 };
 
  return (
   
<footer className="bg-gray-900 text-white pt-14 rounded-top-3">
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Logo + About */}
      <div>
        <a href="/" className="inline-flex items-center gap-2 mb-4 text-2xl font-bold text-white">
          <i className="fas fa-shopping-basket text-green-500"></i>
          Grocery<span className="text-green-500">Mart</span>
        </a>

        <p className="text-gray-400 text-sm leading-7">
          Your trusted grocery store for fresh fruits, vegetables,
          and daily essentials. Quality products delivered
          straight to your doorstep.
        </p>

        {/* Social */}
        <div className="flex gap-4 mt-6 text-lg">
          <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-500 transition">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-sky-400 transition">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-pink-500 transition">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-400 transition">
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>
      </div>

      {/* Quick Links */}
     <div>
  <h3 className="text-lg font-bold mb-5 text-white">Quick Links</h3>
  <ul className="space-y-3 text-sm">
    <li>
      <Link
        href="/USer/Homepage"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-home me-2"></i>
        Home Page
      </Link>
    </li>
    <li>
      <Link
        href="/USer/aboutpage"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-info-circle me-2"></i>
        About Page
      </Link>
    </li>
    <li>
      <Link
        href="/USer/servicespage"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-concierge-bell me-2"></i>
        All Services
      </Link>
    </li>
    <li>
      <Link
        href="/USer/allproductpage"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-shopping-basket me-2"></i>
        All Products
      </Link>
    </li>
    <li>
      <Link
        href="/USer/myorder"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-box-open me-2"></i>
        My Orders
      </Link>
    </li>
  </ul>
</div>

      {/* Customer Support */}
 <div>
  <h3 className="text-lg font-bold mb-5 text-white">Customer Support</h3>
  <ul className="space-y-3 text-sm">
    <li>
      <Link
        href="/USer/myorder"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-box-open me-2"></i>
        My Orders
      </Link>
    </li>
    <li>
      <Link
        href="/USer/checkoutpage"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-credit-card me-2"></i>
        Check Out
      </Link>
    </li>
    <li>
           <Link href="/USer/invoceispage" className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300">
  <i className="fas fa-file-invoice me-2"></i>
  Invoice Page
</Link>
    </li>
    <li>
      <Link
        href="/USer/contactpage"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-envelope me-2"></i>
        Contact Page
      </Link>
    </li>
    <li>
      <Link
        href="/USer/blogpage"
        className="!no-underline text-white m-2 inline-flex items-center hover:text-gray-300"
      >
        <i className="fas fa-blog me-2"></i>
        Blog Page
      </Link>
    </li>
    {/* Add your next <li> item here */}
  </ul>
</div>

      {/* Newsletter */}
      <div>
        <h3 className="text-lg font-bold mb-5">Newsletter</h3>

        <p className="text-gray-400 text-sm leading-6 mb-5">
          Subscribe to get the latest updates, fresh deals,
          and exclusive grocery offers.
        </p>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            type="email"
            onChange={(e)=>setemail(e.target.value)}
            value={email}
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-green-500 transition"
          />

          <button
            type="submit"
            className="w-full rounded bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Subscribe
            <i className="fas fa-paper-plane ml-2"></i>
          </button>
        </form>

        <div className="mt-5 space-y-3 text-sm text-gray-400">
          <p><i className="fas fa-envelope text-green-500 mr-2"></i>support@grocerymart.com</p>
          <p><i className="fas fa-phone text-green-500 mr-2"></i>+20 100 000 0000</p>
        </div>
      </div>

    </div>

    {/* Payment Methods */}
    <div className="border-t border-gray-800 mt-12 pt-6 pb-6 flex flex-col md:flex-row justify-between items-center gap-4">

      <div className="flex flex-wrap justify-center gap-4 text-gray-400 text-2xl">
        <i className="fab fa-cc-visa"></i>
        <i className="fab fa-cc-mastercard"></i>
        <i className="fab fa-cc-paypal"></i>
        <i className="fas fa-money-bill-wave"></i>
      </div>

      <p className="text-gray-400 text-sm text-center">
        © 2026 <span className="text-green-500 font-semibold">GroceryMart</span>.
        All rights reserved.
      </p>

      <div className="flex gap-4 text-gray-400 text-sm">
        <a href="/privacy-policy" className="hover:text-green-500 transition">Privacy Policy</a>
        <a href="/terms" className="hover:text-green-500 transition">Terms</a>
      </div>

    </div>

  </div>
</footer>

  );
}

export default Footer;