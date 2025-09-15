import React from 'react'
import './home.css';

const Home = () => {

    let products = JSON.parse(localStorage.getItem("products")) || []
  return (
    <>
      <h1 className="home-title">Welcome to the Home Page</h1>
      <div className="home-products-container">
        {products.map((product, index) => (
          <div className="home-product-card" key={index}>
            <img className="home-product-image" src={product.image} alt={product.productname} />
            <div className="home-product-details">
              <h2 className="home-product-title">{product.productname}</h2>
              <p className="home-product-price">Price: {product.productprice}</p>
              <p className="home-product-description">{product.productdescription}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Home