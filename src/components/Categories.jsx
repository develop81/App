import '../styles/Categories.css'

function Categories({setActiveCategory, categories, activeCategory}) {
  return (
    <div className='lmj-categories'>

      <label htmlFor='categories'>Filtrer par catégorie :</label>
      
    
      <select
        type='select'
        name='categories'
        id='categories'
        className='lmj-categories-select'
        value={activeCategory}
        onChange={(e) => setActiveCategory(e.target.value)}
        >
        <option value=''>---</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      {/* <input type='reset' name='reset' /> */}
      <button type='reset' onClick={() => setActiveCategory('')}>Réinitialiser</button>
    </div>
  )
}

export default Categories
