import CareScale from './CareScale'
import '../styles/PlantItem.css'

function handleClick(plantName) {
  alert(`Vous voulez acheter 1 ${plantName}? Très bon choix 🌱✨`)
}

function PlantItem({cover, name, water, light, price, soldes, bestSales, specialOffert, isAvailable }) {
  return (
    <ul>
      <li className='lmj-plant-item' onClick={() => handleClick(name)}>
        <img
          className='lmj-plant-item-cover'
          src={cover}
          alt={`${name} cover`}
        />
        {name}
        <span className='lmj-plant-item-price'>{price}€</span>
        {/* <span className='lmj-plant-item-sold'>{soldes}</span> */}
        {/* <span className='lmj-plant-item-bestSales'>{bestSales}</span> */}
        {/* <span className='lmj-plant-item-specialOffert'>{specialOffert}</span> */}
        {/* <span className='lmj-plant-item-isAvailable'>{isAvailable}</span> */}
        <div>
          <CareScale careType='water' scaleValue={water} />
          <CareScale careType='light' scaleValue={light} />

          {bestSales && (
            <div className='lmj-plant-item-bestSales'>Meilleures ventes !</div>
          )}
          {specialOffert && (
            <div className='lmj-plant-item-specialOffert'>Offres spéciales</div>
          )}
          {soldes && (
            <div div className='lmj-plant-item-sold'>Soldes</div>
            )}
          {isAvailable && (
            <div className='lmj-plant-item-available'>Disponible</div>
          )}
          {/* <button onClick={() => handleClick(name)}>
            Ajouter au panier
          </button> */}
        </div>
      </li>
    </ul>
  )
}

export default PlantItem

