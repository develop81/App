import { useState, useEffect } from 'react'
import Banner from '../components/Banner'
import logo from '../assets/logo.png'
import Footer from '../components/Footer'
import Cart from '../components/Cart'
import ShoppingList from '../components/ShoppingList'
import '../styles/Layout.css'
export default function Home() {
  const savedCart = localStorage.getItem('cart')
  const [cart, updateCart] = useState(savedCart ? JSON.parse(savedCart) : [])
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  return (
    <>
      <Banner>
        <img src={logo} alt='logo-la-maison-jungle' className='lmj-logo' />
        <h1 className='lmj-title'>La maison jungle</h1>
      </Banner>
      <div className='lmj-layout-inner'>
        <Cart cart={cart} updateCart={updateCart} />
        {/*On passe le state et la fonction pour le modifier en tant que props pour le composant Cart*/}
        <ShoppingList cart={cart} updateCart={updateCart} />
        {/*Et pareil pour ShoppingList*/}
      </div>
      <Footer />
    </>
  )
}


{/* <Banner>
        <img src={logo} alt='La maison jungle' className='lmg-logo' />
        <h1 className='lmg-title'>La maison jungle</h1>
      </Banner>
      <div className='lmg-layout-inner'>
        <Cart />
        <ChoppingList />
      </div>
      <Footer /> */}