import React from 'react'
import { FaShopify } from "react-icons/fa6";
import { IoSearchOutline } from "react-icons/io5";
import { IoCartOutline } from "react-icons/io5";
import './Navbar.css'
import { Link } from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux'

const Navbar = () => {
  let dispatch = useDispatch();
  let items = useSelector(state=>state);
  console.log(items);
  return (
    <div className='nav'>
      <div className="top-nav">
        <Link to='/'><div className="logo">
            <span>V-shop</span>
            <FaShopify />
        </div></Link>
        <form className='serach-box'>
            <input type="text" placeholder='Search Items..'/>
           <button><IoSearchOutline /></button> 
        </form>

        <Link to="/cart"><div className="cart-box">
        <IoCartOutline />
        <span>{items.cart.length}</span>
        </div>
        </Link>

      </div>

      <div className="bottom-nav">
       <Link to='/'><li>Home</li></Link> 
        <Link to='/shop'><li>Shop</li></Link>
        <Link to='/cart'><li>Cart</li></Link>
        <Link to='/contact'><li>Contact</li></Link>
      </div>


    </div>
  )
}

export default Navbar
