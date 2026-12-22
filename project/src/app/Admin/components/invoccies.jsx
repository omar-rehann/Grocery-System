"use client";
import { useEffect, useState } from "react";
import { useShoworder,useShowbranch } from "../../../hooks/project.js";
import { useRef } from "react";
function AdminInvoices() {
    const cardRef = useRef(null);
  
    // Download PDF
const handleDownload = async () => {
  const html2pdf = (await import("html2pdf.js")).default;

  html2pdf()
    .set({
      margin: 10,
      filename: "invoice.pdf",
      html2canvas: {
        scale: 4,
        onclone: (clonedDoc) => {
          clonedDoc.querySelectorAll("*").forEach((el) => {
            el.style.color = "#111827";
            el.style.backgroundColor = "#ffffff";
            el.style.borderColor = "#e5e7eb";
          });
        },
      },
      jsPDF: {
        format: "a4",
        orientation: "portrait",
      },
    })
    .from(cardRef.current)
    .save();
};
// show branhces
const { data: branches } = useShowbranch();
const allbranch = branches?.data || [];

// show order
  const { data } = useShoworder();
  const orders = Array.isArray(data) ? data : data?.data || [];
  // get personal user
  const [username, setname] = useState("");
  const [email, setemail] = useState("");

  useEffect(() => {
    setname(localStorage.getItem("name") || "");
    setemail(localStorage.getItem("email") || "");
  }, []);

  return (
    <div className="invoices p-4">
      {/* Header */}
      <div className="p-4 rounded-xl border border-gray-900 shadow hover:shadow-lg transition bg-white px-4 mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Invoices
        </h3>
        <p className="text-gray-500 text-sm md:text-base">
          View all your invoices in one place — product details, quantity, price,
          date, and time, with the option to download each one.
        </p>
      </div>

     <div className="content grid md:grid-cols-2 gap-4" ref={cardRef}>
  {orders.map((e, index) => {
    const branch = allbranch.find((b) => b.id === e.branchId);

    return (
      <div
        key={e.id ?? index}
        className="box bg-white shadow-md p-5 rounded-xl"
      >
        {/* Row 1: Name + Email + Payment */}
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div>
            <p className="text-xs text-gray-400 uppercase">Name</p>
            <p className="font-semibold text-gray-900">{e.user.name}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Email</p>
            <p className="font-semibold text-gray-900">{e.user.email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Payment Method</p>
            <p className="font-semibold text-gray-900">{e.paymentMethod}</p>
          </div>
        </div>

        {/* Row 2: Product Name + Category + Price */}
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div>
            <p className="text-xs text-gray-400 uppercase">Product Name</p>
            <p className="font-semibold text-gray-900">
              {e.items?.[0]?.name ?? "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Category</p>
            <p className="font-medium text-gray-800">
              {e.items?.[0]?.category ?? "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Price</p>
            <p className="font-semibold text-gray-900">
              ${e.items?.[0]?.price ?? "0.00"}
            </p>
          </div>
        </div>

        {/* Row 3: Sale + Quantity + Discount */}
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div>
            <p className="text-xs text-gray-400 uppercase">Sale</p>
            <p className="font-semibold text-gray-900">
              {e.items?.[0]?.sale ?? "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Quantity</p>
            <p className="font-medium text-gray-800">
              {e.items?.[0]?.quantity ?? "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Discount</p>
            <p className="font-medium text-gray-800">{e.discount ?? "—"}</p>
          </div>
        </div>

        {/* Row 4: Branch + Date + Total Price */}
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div>
            <p className="text-xs text-gray-400 uppercase">Branch</p>
            <p className="font-medium text-gray-800">
              {branch?.name ?? "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Date</p>
            <p className="font-medium text-gray-800">
              {e.createdAt ? e.createdAt.slice(0, 10) : "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase">Total Price</p>
            <p className="font-medium text-gray-800">${e.totalPrice}</p>
          </div>
        </div>

        <hr />

        <div className="mt-3 flex justify-between items-center">
          <span className="font-bold text-base">
            Total:{" "}
            <span className="text-blue-600">${e.totalPrice ?? "0.00"}</span>
          </span>
          <button
            onClick={handleDownload}
            className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-1.5 rounded-lg"
          >
            <i className="fa-solid fa-download mr-1"></i> Download
          </button>
        </div>
      </div>
    );
  })}
</div>
    </div>
  );
}

export default AdminInvoices;