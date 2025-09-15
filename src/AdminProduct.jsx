import React from 'react'
import './AdminProduct.css';    

const AdminProduct = () => {
    let products = JSON.parse(localStorage.getItem("products")) || []
    return (
        <div className="admin-products-container">
            {products.map((product, index) => (
                <div className="admin-product-card" key={index}>
                    <img className="admin-product-image" src={product.image} alt={product.productname} />
                    <div className="admin-product-details">
                        <h2 className="admin-product-title">{product.productname}</h2>
                        <p className="admin-product-price">Price: {product.productprice}</p>
                        <p className="admin-product-description">{product.productdescription}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AdminProduct