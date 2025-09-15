import React from 'react'
import { useState } from 'react'
import './admin.css';

const Admin = () => {
    let [image, setImage] = useState("")
    let [productname, setProductname] = useState("")
    let [productprice, setProductprice] = useState("")
    let [productdescription, setProductdescription] = useState("")
    let [products, setProducts] = useState([])

    const handleadd = () => {
        let product = {image,productname,productprice,productdescription}
        setProducts([...products, product])
        localStorage.setItem("products", JSON.stringify([...products, product]))
        setImage("")
        setProductname("")
        setProductprice("")
        setProductdescription("")
        alert("Product Added")
    }

  return (
    <div className="admin-container">
      <input
        className="admin-input"
        type="text"
        placeholder='Image URL'
        onChange={(e) => setImage(e.target.value)}
        value={image}
      />
      <input
        className="admin-input"
        type="text"
        placeholder='Product Name'
        onChange={(e) => setProductname(e.target.value)}
        value={productname}
      />
      <input
        className="admin-input"
        type="text"
        placeholder='Product Price'
        onChange={(e) => setProductprice(e.target.value)}
        value={productprice}
      />
      <textarea
        className="admin-textarea"
        name="description"
        id=""
        placeholder='Product Description'
        onChange={(e) => setProductdescription(e.target.value)}
        value={productdescription}
      ></textarea>
      <button
        className="admin-btn"
        onClick={handleadd}
      >
        submit
      </button>
    </div>
  )
}

export default Admin