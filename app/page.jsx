"use client";

import { useEffect, useState } from "react";
import Cards from "./components/Cards"
import Modal from "./components/Modal"
import Hero from "./components/Hero"

export default function Home() {
  const [products, setProducts] = useState([]);
 
 //Gerüst GPT
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setProducts(data);
      })
      .catch(error => console.error('Error fetching products:', error));
  }, []);

  //Modal
  const [isOpen, setIsOpen] = useState(false);
  const closeModal = () => setIsOpen(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  //GPT
  const openModal = (product) => {
      setSelectedProduct(product);
      setIsOpen(true);
    };
  
  //GPT
    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 3;

    // Get current products
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

    // Calculate pages
    const totalPages = Math.ceil(products.length / productsPerPage);
    const pageNumbers = [...Array(totalPages).keys()].map(n => n + 1);

  return (
    
  <div >
    <div className="x-shop">
        <Hero />

        <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">

            {/*CARD */}
            {currentProducts.map((item) => (
              <Cards key={item.id} 
              title={item.title} 
              description={item.description} 
              price={item.price}
              image={item.image} 
              item={item}
              openModal={openModal}/>
            ))}

            {/* GPT */}
            <nav>
              <ul className="pagination justify-content-center mt-4">
                {pageNumbers.map(number => (
                  <li 
                    key={number} 
                    className={`page-item ${number === currentPage ? "active" : ""}`}
                  >
                    <button 
                      className="page-link"
                      onClick={() => setCurrentPage(number)}
                    >
                      {number}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Modal */}
            {isOpen && (
              <Modal 
              title={selectedProduct.title} 
              price={selectedProduct.price} 
              description={selectedProduct.description} 
              image={selectedProduct.image}  
              closeModal={closeModal}/>
            )}

          </div>

          

        </div>
</div>


        
    </div>
  </div>
    
  );
}
