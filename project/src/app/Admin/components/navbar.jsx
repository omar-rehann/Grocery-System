"use client"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Link from 'next/link';
import { useState,useEffect } from 'react';
function AdminNavbarr() {
   const logout = () => {
  localStorage.removeItem("token");
  queryClient.clear();      
  router.push("/Login");
};
 
  return (
    <>
      {[false].map((expand) => (
        <Navbar key={expand} expand={expand} className="bg-body-light shadow rounded-bottom-3">
          <Container fluid>
<Navbar.Brand href="/" className="fw-bold fs-4 text-success d-flex align-items-center">
  <i className="fas fa-shopping-basket me-2"></i>
  Grocery<span className="text-dark">Mart</span>
  <span className="badge bg-success ms-2 fs-6">Admin</span>
</Navbar.Brand>   
       <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
        
<Navbar.Offcanvas
  id={`offcanvasNavbar-expand-${expand}`}
  aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
  placement="start"
>
  <Offcanvas.Header closeButton>
    <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
      <i className="fas fa-shopping-basket me-2"></i>
  Grocery<span className="text-dark">Mart</span>
  <span className="badge bg-success ms-2 fs-6">Admin</span>
    </Offcanvas.Title>
  </Offcanvas.Header>

  <Offcanvas.Body>
   <Nav className="justify-content-end flex-grow-1 pe-3">
  <Link href="/Admin/adminhomepage" className="!no-underline text-black m-2">
    <i className="fas fa-home me-2"></i>
    Home Page
  </Link>

  <Link href="/Admin/addservicesadmin" className="!no-underline text-black m-2">
    <i className="fas fa-info-circle me-2"></i>
    Add Services
  </Link>

  <Link href="/Admin/showservicesadmin" className="!no-underline text-black m-2">
    <i className="fas fa-concierge-bell me-2"></i>
    All Services
  </Link>

  <Link href="/Admin/adminaddcategorey" className="!no-underline text-black m-2">
    <i className="fas fa-shopping-basket me-2"></i>
    Add Category
  </Link>

  <Link href="/Admin/showadmincategrey" className="!no-underline text-black m-2">
    <i className="fas fa-box-open me-2"></i>
    Show Category
  </Link>
  <Link href="/Admin/addproductadmin" className="!no-underline text-black m-2">
  <i className="fas fa-plus-circle me-2"></i>
  Add Product
</Link>

<Link href="/Admin/showproductadmin" className="!no-underline text-black m-2">
  <i className="fas fa-box-open me-2"></i>
  Show Products
</Link>
<Link href="/Admin/adminbranch" className="!no-underline text-black m-2">
  <i className="fas fa-code-branch me-2"></i>
  Add Branch
</Link>

<Link href="/Admin/showbranch" className="!no-underline text-black m-2">
  <i className="fas fa-store me-2"></i>
  Show Branch
</Link>
  <Link href="/Admin/showuser" className="!no-underline text-black m-2">
    <i className="fas fa-users me-2"></i>
    All Users
  </Link>
  <Link href="/Admin/subscription" className="!no-underline text-black m-2">
    <i className="fas fa-envelope me-2"></i>
    All Subscriptions
  </Link>

  <Link href="/Admin/admininvocies" className="!no-underline text-black m-2">
    <i className="fas fa-file-invoice-dollar me-2"></i>
    All Invoices
  </Link>

  <NavDropdown
    title={
      <>
        <i className="fa-solid fa-circle-down me-2 m-2"></i>
        More Pages
      </>
    }
    id={`offcanvasNavbarDropdown-expand-${expand}`}
  >
    <NavDropdown.Divider />

    <NavDropdown.Item href="/" onClick={logout}>
      <i className="fas fa-sign-out-alt me-2 text-danger"></i>
      Logout
    </NavDropdown.Item>
  </NavDropdown>
</Nav>

    

  </Offcanvas.Body>
</Navbar.Offcanvas>

          </Container>
        </Navbar>
      ))}
    </>
  );
}

export default AdminNavbarr;