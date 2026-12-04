// Photos de la galerie. src : chemin dans public/images/ une fois les photos fournies.
import image1 from '../assets/images/gf.png'
import image2 from '../assets/images/fg.png'
import image3 from '../assets/images/nems.png'
import image4 from '../assets/images/croquette.png'
import image5 from '../assets/images/cara.png'
import image6 from '../assets/images/gour.png'
export const gallery = [
  { id: 1, category: 'gateaux', alt: 'Gâteaux et pâtisseries', src: image1 },
  { id: 2, category: 'crepes', alt: 'Crêpes', src: image2 },
  { id: 3, category: 'nems', alt: 'Nems', src: image3 },
  { id: 4, category: 'croquettes', alt: 'Croquettes', src: image4 },
  { id: 5, category: 'Caramel', alt: 'Caramel', src: image5 },
  { id: 6, category: 'autres', alt: 'Autres gourmandises', src: image6 },
]
