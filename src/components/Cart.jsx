import {useState, useEffect} from 'react'
import '../styles/Cart.css'

function Cart({cart, updateCart}) {
  const [isOpen, setIsOpen] = useState(true)
  const total = cart.reduce(
    (acc, plantType) => acc + plantType.amount * plantType.price,
    0,
  ) // on calcule le total grâce à reduce

  useEffect(() => {
    document.title = `lmj: ${total}€ d'achats`
  }, [total])

  return isOpen ? (
    <div className='lmj-cart'>
      {/* <input type='button' name='button' value='Button' /> */}
      <button
        className='lmj-cart-toggle-button'
        onClick={() => setIsOpen(false)}>
        Fermer
      </button>

      {cart.length > 0 ? (
        <div>
          <h2>Panier</h2>
         
          <ul>
            {cart.map(({name, price, amount}, index) => (
              <li key={`${name}-${index}`}>
                {name} {price}€ x {amount}
              </li>
            ))}
            {/* On utilise map pour afficher touts les objets du tableau dans le panier */}
          </ul>
          <h3>Total :{total}€</h3>
          <button
            className='lmj-cart-toggle-button'
            onClick={() => updateCart([])}>
            Vider le panier
          </button>
        </div>
      ) : (
        <div>Votre panier est vide</div>
      )}
    </div>
  ) : (
    <div className='lmj-cart-closed'>
      <button
        className='lmj-cart-toggle-button'
        onClick={() => setIsOpen(true)}>
        Ouvrir le Panier
      </button>
    </div>
  )
}

export default Cart


// export default function Cart() {
//   const monsteraPrice = 8
//   const ivyPrice = 10
//   const flowerPrice = 15
//   return (
//     <div>
//       <h2>Panier</h2>
//       <ul>
//         <li>Monstera : {monsteraPrice}€</li>
//         <li>Lierre : {ivyPrice}€</li>
//         <li>Fleurs : {flowerPrice}€ </li>
//       </ul>
//       Total : {monsteraPrice + ivyPrice + flowerPrice}€
//     </div>
//   )
// }
// function Cart() {
//   const monsteraPrice = 8
//   const [cart, updateCart] = useState(0)

//   return (
//     <div className='lmj-cart'>
//       <h2>Panier</h2>
//       <div>
//         Monstera : {monsteraPrice}€
//         <button onClick={() => updateCart(cart + 1)}>Ajouter</button>
//       </div>
//       <h3>Total : {monsteraPrice * cart}€</h3>
//     </div>
//   )
// }
// export default Cart




// function Cart() {
//   const monsteraPrice = 8
//   const [cart, updateCart] = useState(0)
//   const [isOpen, setIsOpen] = useState(true)

//   return isOpen ? (
//     <div className='lmj-cart'>
//       <button
//         className='lmj-cart-toggle-button'
//         onClick={() => setIsOpen(false)}>
//         Fermer
//       </button>
//       <h2>Panier</h2>
//       <div>Monstera : {monsteraPrice}€</div>
//       <button onClick={() => updateCart(cart + 1)}>Ajouter</button>
//       <h3>Total : {monsteraPrice * cart}€</h3>
//       <button onClick={() => updateCart(0)}>Vider le panier</button>
//     </div>
//   ) : (
//     <div className='lmj-cart-closed'>
//       <button
//         className='lmj-cart-toggle-button'
//         onClick={() => setIsOpen(true)}>
//         Ouvrir le Panier
//       </button>
//     </div>
//   )
// }

// export default Cart