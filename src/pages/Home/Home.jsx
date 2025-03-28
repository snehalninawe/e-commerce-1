import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import heroImg from '../../assets/bg0.gif'
import './Home.css'
import { category } from '../../Categories'
import Product from '../../components/Product/Product'
import { dummydata } from '../../dummydata'

const Home = () => {
  let [cate,setCate] = useState(dummydata);

  function filterProduct(category){
    const updatedata = dummydata.filter((item)=>(item.category===category))
    setCate(updatedata);
  }
  return (
    <div className='home'>

      <div className="hero-img">
        <img src={heroImg} alt="" />
      </div>

      <div className="category-section">
      {category.slice(0,5).map((item)=>(
        <div className="category-card" onClick={()=>{
          filterProduct(item.name);
        }}>
            <img src={item.image} alt="" />
            <span>{item.name}</span>
        </div>
      ))}
      </div>
      <h1>Trending Products</h1>
      <div className="product-section">
        {cate.slice(0,7).map((item)=>(
          <Product name={item.name} image={item.image} price={item.price} id={item.id}/>
        ))}
      </div>

      
    </div>
  )
}

export default Home
