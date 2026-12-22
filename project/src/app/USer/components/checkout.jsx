"use client";
import { useState, useEffect } from "react";
import { useShoworderitem, useShowbranch, useAddorder } from "../../../hooks/project.js";
import Swal from "sweetalert2";

const TAX_RATE = 0.14;
const inputClass =
  "border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition disabled:bg-slate-100";
const labelClass = "text-xs font-semibold text-slate-500 uppercase";

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  );
}

function Check() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [cardLast4, setCardLast4] = useState("");
  const [payment, setPayment] = useState("cash");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    setName(localStorage.getItem("name") || "");
    setEmail(localStorage.getItem("email") || "");
    setUserId(localStorage.getItem("iduser") || "");
  }, []);

  const { data: allbranch } = useShowbranch();
  const branches = allbranch?.data || [];

  const { data } = useShoworderitem();
  const allorder = data?.data || [];

  const subtotal = allorder.reduce(
    (sum, i) => sum + Number(i.price) * Number(i.quantity || 1),
    0
  );
  const discount = allorder.reduce(
    (sum, i) =>
      sum + Number(i.price) * Number(i.quantity || 1) * (Number(i.sale || 0) / 100),
    0
  );
  const tax = (subtotal - discount) * TAX_RATE;
  const finalTotal = subtotal - discount + tax;

  const { mutate, isPending } = useAddorder();

  const showError = (text) =>
    Swal.fire({
      icon: "error",
      title: "Add order failed",
      text,
      confirmButtonColor: "#0F6E56",
    });

  const handleSubmit = () => {
    if (!userId) return showError("Please login first");
    if (!branchId) return showError("Choose a branch");
    if (payment === "card" && !/^\d{4}$/.test(cardLast4))
      return showError("Enter the last 4 digits of the card");
    if (Number(amount) < Number(finalTotal.toFixed(2)))
      return showError("Amount paid is less than the total");

    mutate(
      {
        userId,
        branchId,
        paymentMethod: payment,
        cardLast4: payment === "card" ? cardLast4 : null,
        items: allorder.map((i) => ({
          productId: i.productId,
          quantity: Number(i.quantity || 1),
        })),
      },
      {
        onSuccess: () => {
          setCardLast4("");
          setAmount("");
          Swal.fire({
            icon: "success",
            title: "Order added successfully!",
            confirmButtonColor: "#0F6E56",
          });
        },
        onError: (error) =>
          showError(error.response?.data?.message || error.message),
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
          <p className="text-slate-500 text-sm mt-1">Complete the transaction securely</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-user text-green-600"></i>
                Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className={labelClass}>Name</span>
                  <p className="text-sm font-medium text-slate-800">{name}</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className={labelClass}>Email</span>
                  <p className="text-sm font-medium text-slate-800">{email}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-credit-card text-green-600"></i>
                Payment Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className={labelClass}>Card Last 4 Digits</label>
                  <input
                    value={cardLast4}
                    onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ""))}
                    maxLength={4}
                    disabled={payment !== "card"}
                    placeholder="4242"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className={labelClass}>Payment Method</label>
                  <select
                    value={payment}
                    onChange={(e) => setPayment(e.target.value)}
                    className={inputClass}
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Card</option>
                    <option value="wallet">Wallet</option>
                    <option value="bank">Bank Transfer</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className={labelClass}>Amount Paid</label>
                  <input
                    type="number"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={finalTotal.toFixed(2)}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="w-full">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-receipt text-green-600"></i>
                Order Summary
              </h2>

              <div className="space-y-3 mb-5 border-t border-slate-100 pt-4">
                <div className="space-y-2 border-b border-slate-100 pb-3">
                  {allorder.map((item, index) => (
                    <div key={item.id ?? index} className="flex justify-between gap-3 text-sm">
                      <span className="text-slate-700 truncate">{item.name}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-medium text-slate-800">x{item.quantity || 1}</span>
                        {Number(item.sale) > 0 && (
                          <span className="text-xs text-red-500 bg-red-50 px-1.5 py-0.5 rounded">
                            -{item.sale}%
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <Row label="Products" value={allorder.length} />
                <Row label="Total Price" value={`$${subtotal.toFixed(2)}`} />
                <Row label="Sale" value={`-$${discount.toFixed(2)}`} />
                <Row label="Tax (14%)" value={`$${tax.toFixed(2)}`} />

                <div className="border-t border-slate-100 pt-3 flex justify-between">
                  <span className="font-semibold text-slate-800">Total</span>
                  <span className="font-bold text-green-600 text-lg">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>

                <select
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className={`${inputClass} w-full`}
                >
                  <option value="">Choose branch</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleSubmit}
                disabled={allorder.length === 0 || isPending}
                className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-medium p-3 rounded cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i className="fa-solid fa-circle-chevron-right"></i>
                <span>{isPending ? "Saving..." : "Complete Sale"}</span>
              </button>

              <p className="text-xs text-slate-400 text-center mt-4 flex items-center justify-center gap-1">
                <i className="fa-solid fa-shield-halved"></i>
                Secure transaction
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Check;