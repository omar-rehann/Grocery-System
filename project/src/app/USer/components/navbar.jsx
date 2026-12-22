"use client"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
function Navbarr() {
 const logout = () => {
  localStorage.removeItem("token");
    localStorage.removeItem("allobject");

  queryClient.clear();      
  router.push("/Login");
};


  return (
    
    <>
      {[false].map((expand) => (
        <Navbar key={expand} expand={expand} className="bg-body-light shadow rounded-bottom-3">
          <Container fluid>
<Navbar.Brand href="/" className="fw-bold fs-4 text-success">
  <i className="fas fa-shopping-basket me-2"></i>
  Grocery<span className="text-dark">Mart</span>
  <span className="badge bg-success ms-2 fs-6">User</span>
</Navbar.Brand>      
      <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
        
<Navbar.Offcanvas
  id={`offcanvasNavbar-expand-${expand}`}
  aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
  placement="start"
>
  <Offcanvas.Header closeButton>
    <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
      <i className="fas fa-shopping-basket me-2 text-success"></i>
      Grocery App
    </Offcanvas.Title>
  </Offcanvas.Header>

  <Offcanvas.Body>
    <Nav className="justify-content-end flex-grow-1 pe-3">
      <Link href="/USer/Homepage" className='!no-underline text-black m-2'><i className="fas fa-home me-2"></i>
        Home Page</Link>
          <Link href="/USer/aboutpage" className='!no-underline text-black m-2'> <i className="fas fa-info-circle me-2"></i>
        About Page</Link>  
         <Link href="/USer/servicespage" className='!no-underline text-black m-2'>   <i className="fas fa-concierge-bell me-2"></i>
        All Services</Link>  
           <Link href="/USer/allproductpage" className='!no-underline text-black m-2'>   <i className="fas fa-shopping-basket me-2"></i>
        All Products</Link>  
         <Link href="/USer/myorder" className='!no-underline text-black m-2'>  <i className="fas fa-box-open me-2"></i>
        My Orders</Link>  
           <Link href="/USer/checkoutpage" className='!no-underline text-black m-2'>   <i className="fas fa-credit-card me-2"></i>
        Check Out</Link>  
         <Link href="/USer/invoceispage" className="!no-underline text-black m-2">
  <i className="fas fa-file-invoice me-2"></i>
  Invoice Page
</Link>
          <Link href="/USer/contactpage" className='!no-underline text-black m-2'> <i className="fas fa-envelope me-2"></i>
        Contact Page</Link>  
    

      <NavDropdown
        title={
          <>
          <i className="fa-solid fa-circle-down me-2 m-2"></i>
            More Pages
          </>
        }
        id={`offcanvasNavbarDropdown-expand-${expand}`}
      >
        
        <NavDropdown.Item href="/USer/blogpage" className='m-2'>
        <i className="fas fa-blog me-2 "></i>
          Blog
          
        </NavDropdown.Item>

        <NavDropdown.Item href="/USer/storepage" className='m-2'>
        <i className="fas fa-store me-2"></i>
          Our Stores
        
        </NavDropdown.Item>

        <NavDropdown.Item href="/USer/termpage" className='m-2'>
         <i className="fas fa-file-contract me-2"></i>
          Terms & Conditions
        </NavDropdown.Item>

        <NavDropdown.Item href="/USer/policypage" className='m-2'>
        <i className="fas fa-shield-alt me-2"></i>
          Privacy Policy
        </NavDropdown.Item>

        <NavDropdown.Item href="/USer/faq" className='m-2'>
           <i className="fas fa-question-circle me-2"></i>
          FAQ Questions
          
        </NavDropdown.Item>

        <NavDropdown.Divider />

        <NavDropdown.Item href="/Login" onClick={logout}>
          <i className="fas fa-sign-out-alt me-2 text-danger"></i>
          Logout
        </NavDropdown.Item>
      </NavDropdown>

    </Nav>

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

  </Offcanvas.Body>
</Navbar.Offcanvas>

          </Container>
        </Navbar>
      ))}
    </>
  );
}

export default Navbarr;
