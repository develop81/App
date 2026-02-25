import monstera from '../assets/monstera.png'
import lyrata from '../assets/lyrata.png'
import pothos from '../assets/pothos.png'
import succulent from '../assets/succulent.png'
import olivier from '../assets/olivier.png'
import basil from '../assets/basil.png'
import mint from '../assets/mint.png'
import calathea from '../assets/calathea.png'
import cactus from '../assets/cactus.png'
import yucca from '../assets/yucca.png'
import geranium from '../assets/geranium.png'
import aloe from '../assets/aloe.png'


export const plantList = [
  {
    name: 'Monstera',
    category: 'Classique',
    id: '1ed',
    light: 2,
    water: 3,
    cover: monstera,
    price:15,
    bestSales: true,
    soldes: true,
    specialOffert: true,
    isAvailable: true,
    
  },
  {
    name: 'Ficus lyrata',
    category: 'Classique',
    id: '2ab',
    light: 3,
    water: 1,
    cover: lyrata,
    price: 16,
    specialOffert: true,
    isAvailable: true,        
  },
  {
    name: 'Pothos argenté',
    category: 'Classique',
    id: '3ze',
    light: 1,
    water: 2,
    cover: pothos,
    price: 9,
    soldes:true
  },
  {
    name: 'Yucca',
    category: 'Classique',
    id: '4rf',
    light: 3,
    water: 1,
    cover: yucca,
    price: 17,
    specialOffert: true,
    
  },
  {
    name: 'Olivier',
    category: 'Extérieur',
    id: '5qw',
    light: 3,
    water: 2,
    cover: olivier,
    price: 25,
    isAvailable: false,
  },
  {
    name: 'Géranium',
    category: 'Extérieur',
    id: '6sw',
    light: 3,
    water: 2,
    cover: geranium,
    price: 2
  },
  {
    name: 'Basilic',
    category: 'Extérieur',
    id: '7er',
    light: 3,
    water: 2,
    cover: basil,
    price: 5,
    specialOffert: true,
  },
  {
    name: 'Aloe',
    category: 'Plante grasse',
    id: '8rf',
    light: 3,
    water: 1,
    cover: aloe,
    price: 4,
    specialOffert: true,
  },
  {
    name: 'Succulente',
    category: 'Plante grasse',
    id: '9bn',
    light: 2,
    water: 1,
    cover: succulent,
    price: 4,
    soldes:true,
  },
  {
    name: 'Menthe',
    category: 'Extérieur',
    id: '10ty',
    light: 2,
    water: 2,
    cover: mint,
    price: 2,
    bestSales:true,
  },
  {
    name: 'Calathea',
    category: 'Classique',
    id: '11bn',
    light: 2,
    water: 3,
    cover: calathea,
    price: 3,
    bestSales:false,
  },
  {
    name: 'cactus',
    category: 'Plante grasse',
    id: '12sd',
    light: 3,
    water: 1,
    cover: cactus,
    price: 4,
    soldes:true
  }

]
