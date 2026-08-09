// Import the images directly from your local assets folder
import jollofImg from './assets/jollof.jpg';
import egusiImg from './assets/egusi.jpg';
import suyaImg from './assets/suya.jpg';

export const NIGERIAN_MENU = [
  {
    id: 1,
    name: "Smokey Party Jollof",
    description: "Authentic firewood-infused Jollof rice served with dynamic grilled pepper chicken and sweet plantains.",
    price: 4500,
    category: "Rice",
    image: jollofImg
  },
  {
    id: 2,
    name: "Pounded Yam & Gourmet Egusi",
    description: "Fluffy, freshly pounded yam paired with rich, structured Egusi soup loaded with assorted beef and tripe.",
    price: 6000,
    category: "Swallow",
    image: egusiImg
  },
  {
    id: 3,
    name: "Charcoal Grilled Suya Platter",
    description: "Thinly sliced flank steak spiced with authentic local Yaji, grilled over open flames, served with red onions.",
    price: 3500,
    category: "Grills",
    image: suyaImg
  }
];
