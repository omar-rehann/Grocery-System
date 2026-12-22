"use client";
import { useState } from "react";
import { useShowproduct,useAddorderitem } from "../../../hooks/project.js";
import Swal from "sweetalert2";
function Popularproduct() {
  const { data } = useShowproduct();
  const {mutate:addToCartMutate}=useAddorderitem();
  const [quantity, setquantity] = useState({});
  const products = data?.data || [];
const addToCart = (product) => {
  const qty = quantity[product.id] || 1;
  addToCartMutate(
    {
      productId: product.id,
      quantity: qty,
    },
    {
      onSuccess: () => {
        setquantity((prev) => ({
          ...prev,
          [product.id]: 1
        }));

        Swal.fire({
            title: "Product Added Successfully!",
          text: `${product.name} x ${qty}`,
                          confirmButtonColor: "#0F6E56",
        });
      },
      onError: (error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error?.response?.data?.message || "Something went wrong"
        });
      }
    }
  );
};

  return (
    <div className="popular p-3">
      <div className="container w-full mb-8 p-4 bg-white rounded-xl border border-gray-900 shadow hover:shadow-lg transition">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Popular Products
        </h3>
        <p className="text-gray-500 text-sm md:text-base">
          Explore our most popular and best-selling products.
        </p>
      </div>

      <div className="content">
        <div className="products grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, 15).map((product) => {
            const qty = quantity[product.id] || 1;

            return (
              <div
                key={product.id}
                className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4"
              >
                <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                  ${product.sale}
                </span>

                <div className="image rounded-xl overflow-hidden flex items-center justify-center">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-40  group-hover:scale-110 transition duration-300"
                  />
                </div>

                <div className="text mt-4">
                  <span className="text-xs text-green-600 font-medium">
                    {product.category?.name}
                  </span>
                  <h4 className="text-lg font-bold text-gray-800 mt-1">{product.name}</h4>
                  <div className="flex items-baseline gap-2 mt-2">
                    <h5 className="text-xl font-bold text-green-600">${product.price}</h5>
                    <span className="text-sm text-gray-400 line-through">
                      ${product.price * 2 - 20}
                    </span>
                  </div>
                </div>

                <div className="count flex items-center justify-center gap-5 mt-4">
                  <button
                    onClick={() =>
                      setquantity((prev) => ({
                        ...prev,
                        [product.id]: (prev[product.id] || 1) + 1,
                      }))
                    }
                    className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition"
                  >
                    +
                  </button>

                  <h6 className="font-semibold text-gray-800 text-base">{qty}</h6>

                  <button
                    onClick={() =>
                      setquantity((prev) => ({
                        ...prev,
                        [product.id]: Math.max(1, (prev[product.id] || 1) - 1),
                      }))
                    }
                    className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition"
                  >
                    -
                  </button>
                </div>

                <div className="but mt-auto pt-4">
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full rounded bg-[#16A34A] text-white py-2 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300"
                  >
                    <i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Popularproduct;