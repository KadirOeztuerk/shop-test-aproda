export default function Cards({title, description, price, image, openModal, item}) {
    return(
        <div className="col">
              <div className="card shadow-sm h-100 d-flex flex-column">
                <img 
                  src={image} 
                  className="card-img-top" 
                  alt={title}
                  style={{ height: "350px", objectFit: "cover" }} 
                />

                <div className="card-body d-flex flex-column">
                  <p className="card-text flex-grow-1">
                    {title}
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="p">
                      <button onClick={() => openModal(item)} type="button" className="btn btn-sm btn-outline-secondary">
                        Modal
                      </button>
                      
                    </div>
                    <strong className="text-body-secondary">{price}<span> CHF</span></strong>
                  </div>
                </div>
              </div>
            </div>
    )
            
}