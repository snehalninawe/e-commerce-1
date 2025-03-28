import React, { useState } from 'react'
import './Cart.css'
import CartCard from '../../components/CartCard/CartCard'
import { useSelector } from 'react-redux'
import emptyCart from '../../assets/emptycart.png'

function Cart() {
  let items = useSelector(state=>state)
  let total = items.cart.reduce((a,b)=>a+b.price,0)
  return (
    <div className='cart'>
      {items.cart.length<=0?
      <div className='empty'>
        <img src={emptyCart} alt="" />
        <h1>Empty Cart..!</h1>

      </div>: 
      <div className="cartcard-section">
        {items.cart.map((item)=>(
          <CartCard name={item.name} image={item.image} price={item.price} id={item.id}/>
        ))}
        <div className="price-section">
        <span>Total Products: {items.cart.length}</span>
        <span>Total Price: {total}</span>
        </div>
      </div>
      }
    </div>
  )
}

export default Cart
