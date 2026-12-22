"use client"
import Table from 'react-bootstrap/Table';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useEditproduct, useDeleteproduct, useShowproduct, useShowcategorey } from '../../../hooks/project.js';
import Swal from "sweetalert2";

function Showproduct() {
  const { data } = useShowproduct();
  const products = data?.data || [];
  const { data: catData } = useShowcategorey();
  const categories = catData?.data || [];
  const { mutate: remove } = useDeleteproduct();
  const { mutate: edit } = useEditproduct();
  const [selected, setSelected] = useState(null);
  const handleClose = () => setSelected(null);

  const handleSave = () => {
    const { id, name, img, price, sale, categoryId } = selected;

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("sale", sale);
    formData.append("categoryId", categoryId);
    if (img instanceof File) formData.append("file", img);
    edit({ id, formData }, {
      onSuccess: () => {
        handleClose();
        Swal.fire({ icon: "success", title: "Updated", confirmButtonColor: "#0F6E56" });
      },
      onError: (error) =>
        Swal.fire({
          icon: "error",
          title: "Update failed",
          text: error.response?.data?.message || error.message,
        }),
    });
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This product will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (!result.isConfirmed) return;
      remove(id, {
        onSuccess: () =>
          Swal.fire({
            icon: "success",
            title: "Deleted Successfully",
            text: "The product has been deleted.",
            confirmButtonColor: "#0F6E56",
          }),
        onError: (error) =>
          Swal.fire({
            icon: "error",
            title: "Delete Failed",
            text: error.response?.data?.message || error.message,
          }),
      });
    });
  };

  const inputClass =
    "w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200";

  return (
    <div className="showproduct m-3 p-3">
      <Table striped bordered hover responsive className="align-middle">
        <thead className="text-center">
          <tr>
            <th>#</th>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Sale</th>
            <th>Categorey</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {products.map((product, index) => (
            <tr key={product.id}>
              <td className="p-3">{index + 1}</td>
              <td className="p-3">
                <img src={product.img} className="w-30 h-30 rounded mx-auto" alt={product.name} width={80} />
              </td>
              <td className="p-3"><h4>{product.name}</h4></td>
              <td className="p-3"><h4>{product.price}</h4></td>
              <td className="p-3"><h4>{product.sale}</h4></td>
              <td className="p-3">
                <h4>
                  {product.categorey?.name ||
                    categories.find((c) => c.id === product.categoryId)?.name}
                </h4>
              </td>
              <td className="p-3">
                <div className="flex justify-center gap-2">
                  <Button variant="primary" onClick={() => setSelected(product)}>
                    Edit product
                  </Button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={!!selected} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selected && (
            <div className="space-y-4">
              <img
                src={selected.img instanceof File ? URL.createObjectURL(selected.img) : selected.img}
                alt="preview"
                width={100}
                className="rounded mx-auto d-block"
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setSelected({ ...selected, img: file });
                }}
                className={inputClass}
              />

              <input
                type="text"
                placeholder="Product name"
                value={selected.name || ""}
                onChange={(e) => setSelected({ ...selected, name: e.target.value })}
                className={inputClass}
              />

              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Price"
                value={selected.price ?? ""}
                onChange={(e) => setSelected({ ...selected, price: e.target.value })}
                className={inputClass}
              />

              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Sale"
                value={selected.sale ?? ""}
                onChange={(e) => setSelected({ ...selected, sale: e.target.value })}
                className={inputClass}
              />

              <select
                value={selected.categoryId || ""}
                onChange={(e) => setSelected({ ...selected, categoryId: e.target.value })}
                className={inputClass}
              >
                <option value="">Select Categorey</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="primary" onClick={handleSave}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Showproduct;