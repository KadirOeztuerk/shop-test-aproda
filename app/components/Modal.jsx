export default function Modal({closeModal, image, title, description, price} ) {
    return(
        <div 
                className="modal fade show d-block" 
                tabIndex="-1"
                onClick={closeModal}
                style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
              >
                <div 
                  className="modal-dialog modal-dialog-centered modal-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="modal-content">

                    <div className="modal-header">
                      <h5 className="modal-title">{title}</h5>
                      <button 
                        type="button" 
                        className="btn-close" 
                        onClick={closeModal}
                      ></button>
                    </div>

                    <div className="modal-body text-center">
                      <img 
                        src={image} 
                        alt={title}
                        className="img-fluid mb-3 d-block mx-auto"
                        style={{ maxHeight: "400px", objectFit: "contain" }}
                      />

                      <p>{description}</p>
                      <strong>{price} CHF</strong>
                    </div>

                  </div>
                </div>
              </div>
    )
}