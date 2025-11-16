"use client";


import { useEffect, useState } from "react";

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
  
  return (
    
  <div >
    <div className="shop">
          {products.map((item) => (
            <div key={item.id} className="card">
              <h2 className="">Artikel</h2>
              <h3 className="">{item.title}</h3>
              <p>{item.price} €</p>
              <button 
                onClick={() => openModal(item)}>
                Modal
              </button>
            </div>
          ))}

          {/* Modal außerhalb der map */}
          {isOpen && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal" >
                <img src={selectedProduct.image} alt={selectedProduct.title} />
                <h2>{selectedProduct.title}</h2>
                <p>{selectedProduct.description}</p>
                <p>{selectedProduct.price} €</p>

                <button className="close-btn" onClick={closeModal}>
                  Schließen
                </button>
              </div>
            </div>
          )}
    </div>
  </div>
    
  );
}
