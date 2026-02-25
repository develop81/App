import '../styles/Banner.css'
// import logo from '../assets/logo.png'

function Banner({ children }) {
  return <div className='lmj-banner'>{children}</div>

}
export default Banner

// export default function Banner() {
//   const title = 'La maison Jungle'
//   return (
//     <div className='lmj-banner'>
//       <img src={logo} alt='La maison Jungle' className='logo' />
//       <h1 className='feuille-title'>{title}</h1>
//     </div>
//   )
// }
