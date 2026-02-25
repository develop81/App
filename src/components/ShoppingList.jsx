import {useState} from 'react'
import {plantList} from '../datas/plantList'
import '../styles/ShoppingList.css'
import PlantItem from './PlantItem'
import Categories from '../components/Categories'

// const plantList = [
//     "monstera",
//     'ficus lyrata',
//     'pothos argenté',
//     'yucca',
//     'palmier'
// ]

export default function ShoppingList({cart, updateCart}) {
  const [activeCategory, setActiveCategory] = useState('') // on a défini ici un nouveau state qui contient la catégorie. Il est initié à ""

  const categories = plantList.reduce(
    (acc, plant) =>
      acc.includes(plant.category) ? acc : acc.concat(plant.category),
    [],
  )
  const addToCart = (name, price) => {
    const currentPlantSaved = cart.find((plant) => plant.name === name)
    if (currentPlantSaved) {
      const cartFilteredCurrentPlant = cart.filter(
        (plant) => plant.name !== name,
      )
      updateCart([
        ...cartFilteredCurrentPlant,
        {name, price, amount: currentPlantSaved.amount + 1},
      ])
    } else {
      updateCart([...cart, {name, price, amount: 1}])
    }
  }

  // const removeFromCart = (name, price) => {
  //   const currentPlantSaved = cart.find((plant) => plant.name === name)
  //   if (currentPlantSaved) {
  //     if (currentPlantSaved.amount > 1) {
  //       const cartFilteredCurrentPlant = cart.filter(
  //         (plant) => plant.name !== name
  //       )
  //       updateCart([
  //         ...cartFilteredCurrentPlant,
  //         { name, price, amount: currentPlantSaved.amount - 1 }
  //       ])
  //     } else {
  //       updateCart(cart.filter((plant) => plant.name !== name))
  //     }
  //   }
  // }
  return (
    <div className='lmj-shopping-list'>
      <Categories
        categories={categories}
        setActiveCategory={setActiveCategory}
        activeCategory={activeCategory}
      />

      <ul className='lmj-plant-list'>
        {plantList.map(
          ({
            id,
            cover,
            name,
            water,
            light,
            price,
            category,
            sales,
            bestSales,
            specialOffert,
            soldes,
            isAvailable,
          }) =>
            !activeCategory || activeCategory === category ? (
              <div key={id}>
                <PlantItem
                  cover={cover}
                  name={name}
                  water={water}
                  light={light}
                  price={price}
                  // categories={categories}
                  sales={sales}
                  bestSales={bestSales}
                  specialOffert={specialOffert}
                  soldes={soldes}
                  isAvailable={isAvailable}
                />
                {/* {bestSales && (
                  <div className='lmj-plant-item-best-sales'>Meilleures ventes</div>
                )} */}
                {/* {specialOffert && (
                  <div className='lmj-plant-item-specialOffert'>Offres Spéciales</div>
                )}
                {soldes && <div className='lmj-plant-item-sold'>Soldes</div>} */}
                
                <button onClick={() => addToCart(name, price)}>
                  ajouter au panier
                </button>
              </div>
            ) : null,
        )}
      </ul>

      {/* <ul>
        {categories.map((cat) => (
          <li key={cat}>{cat}</li>
        ))}
      </ul>
      <ul className='lmg-plant-list'>
        {plantList.map((plant) => (
          <li key={plant.id} className='lmg-plant-item'>
            {plant.name}
            {plant.isSpecialOffert && <div className='lmg-sales'>Soldes</div>}
          </li>
        ))}
      </ul>

      <ul className='lmj-plant-list'>
        {plantList.map((plant) => (
          <li key={plant.id} className='lmj-plant-item'>
            {}
          </li>
        ))}
      </ul> */}
    </div>
  )
}

//  <ul>
//       {plantList.map((plant) => (
//           <li key={`${plant}-${index}`}>{plant}</li>
//       ))}
//     </ul>
