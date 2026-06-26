import product_1 from '../assets/images/product_1.jpg'
import product_2 from '../assets/images/product_2.jpg'
import product_3 from '../assets/images/product_3.jpg'
import product_4 from '../assets/images/product_4.jpg'
import product_5 from '../assets/images/product_5.jpg'
import product_6 from '../assets/images/product_6.jpg'
import product_7 from '../assets/images/product_7.jpg'
import product_8 from '../assets/images/product_8.jpg'
import product_9 from '../assets/images/product_9.jpg'
import product_10 from '../assets/images/product_10.jpg'
import product_11 from '../assets/images/product_11.jpg'
import product_12 from '../assets/images/product_12.jpg'
import product_13 from '../assets/images/product_13.jpg'
import product_14 from '../assets/images/product_14.jpg'
import product_15 from '../assets/images/product_15.jpg'
import product_16 from '../assets/images/product_16.jpg'
import product_17 from '../assets/images/product_17.jpg'
import product_18 from '../assets/images/product_18.jpg'
import product_19 from '../assets/images/product_19.jpg'
import product_20 from '../assets/images/product_20.jpg'

const productos = [
  // ELECTRÓNICA
  { 
    id: 1,  
    nombre: 'Laptop Gamer',       
    variant: '16GB RAM, RTX 4060', 
    categoria: 'Electrónica', 
    precio: 15000, 
    imagen: product_1,
    image: product_1,
    title: 'Laptop Gamer',
    price: 15000,
    rating: { rate: 4.8 }
  },
  { 
    id: 2,  
    nombre: 'Mouse RGB',          
    variant: 'Wireless Black',     
    categoria: 'Electrónica', 
    precio: 500,   
    imagen: product_2,
    image: product_2,
    title: 'Mouse RGB',
    price: 500,
    rating: { rate: 4.8 }
  },
  { 
    id: 3,  
    nombre: 'Teclado Mecánico',   
    variant: 'Blue Switches',      
    categoria: 'Electrónica', 
    precio: 1200,  
    imagen: product_3,
    image: product_3,
    title: 'Teclado Mecánico',
    price: 1200,
    rating: { rate: 4.8 }
  },
  { 
    id: 4,  
    nombre: 'Monitor 4K',         
    variant: '27" 144Hz',          
    categoria: 'Electrónica', 
    precio: 8500,  
    imagen: product_4,
    image: product_4,
    title: 'Monitor 4K',
    price: 8500,
    rating: { rate: 4.8 }
  },
  { 
    id: 5,  
    nombre: 'Audífonos Bluetooth',
    variant: 'Noise Cancelling',   
    categoria: 'Electrónica', 
    precio: 2300,  
    imagen: product_5,
    image: product_5,
    title: 'Audífonos Bluetooth',
    price: 2300,
    rating: { rate: 4.8 }
  },

  // ROPA
  { 
    id: 6,  
    nombre: 'Playera Negra',      
    variant: 'Algodón, Talla M',   
    categoria: 'Ropa',        
    precio: 250,   
    imagen: product_6,
    image: product_6,
    title: 'Playera Negra',
    price: 250,
    rating: { rate: 4.8 }
  },
  { 
    id: 7,  
    nombre: 'Jeans Slim Fit',     
    variant: 'Azul, Talla 32',     
    categoria: 'Ropa',        
    precio: 800,   
    imagen: product_7,
    image: product_7,
    title: 'Jeans Slim Fit',
    price: 800,
    rating: { rate: 4.8 }
  },
  { 
    id: 8,  
    nombre: 'Sudadera Hoodie',    
    variant: 'Gris, Talla L',      
    categoria: 'Ropa',        
    precio: 650,   
    imagen: product_8,
    image: product_8,
    title: 'Sudadera Hoodie',
    price: 650,
    rating: { rate: 4.8 }
  },
  { 
    id: 9,  
    nombre: 'Chamarra de Cuero',  
    variant: 'Negro, Talla M',     
    categoria: 'Ropa',        
    precio: 1800,  
    imagen: product_9,
    image: product_9,
    title: 'Chamarra de Cuero',
    price: 1800,
    rating: { rate: 4.8 }
  },
  { 
    id: 10, 
    nombre: 'Tenis Casuales',     
    variant: 'Blancos, 27 MX',     
    categoria: 'Ropa',        
    precio: 1500,  
    imagen: product_10,
    image: product_10,
    title: 'Tenis Casuales',
    price: 1500,
    rating: { rate: 4.8 }
  },

  // HOGAR
  { 
    id: 11, 
    nombre: 'Cafetera',           
    variant: '12 tazas',           
    categoria: 'Hogar',       
    precio: 1100,  
    imagen: product_11,
    image: product_11,
    title: 'Cafetera',
    price: 1100,
    rating: { rate: 4.8 }
  },
  { 
    id: 12, 
    nombre: 'Aspiradora',         
    variant: 'Inalámbrica',        
    categoria: 'Hogar',       
    precio: 3200,  
    imagen: product_12,
    image: product_12,
    title: 'Aspiradora',
    price: 3200,
    rating: { rate: 4.8 }
  },
  { 
    id: 13, 
    nombre: 'Lámpara LED',        
    variant: 'Escritorio, Touch',  
    categoria: 'Hogar',       
    precio: 450,   
    imagen: product_13,
    image: product_13,
    title: 'Lámpara LED',
    price: 450,
    rating: { rate: 4.8 }
  },
  { 
    id: 14, 
    nombre: 'Sartén Antiadherente', 
    variant: '28cm',             
    categoria: 'Hogar',       
    precio: 600,   
    imagen: product_14,
    image: product_14,
    title: 'Sartén Antiadherente',
    price: 600,
    rating: { rate: 4.8 }
  },
  { 
    id: 15, 
    nombre: 'Juego de Sábanas',   
    variant: 'King Size',          
    categoria: 'Hogar',       
    precio: 950,   
    imagen: product_15,
    image: product_15,
    title: 'Juego de Sábanas',
    price: 950,
    rating: { rate: 4.8 }
  },

  // DEPORTES
  { 
    id: 16, 
    nombre: 'Balón de Fútbol',    
    variant: 'Talla 5, FIFA',      
    categoria: 'Deportes',    
    precio: 550,   
    imagen: product_16,
    image: product_16,
    title: 'Balón de Fútbol',
    price: 550,
    rating: { rate: 4.8 }
  },
  { 
    id: 17, 
    nombre: 'Mancuernas',         
    variant: 'Par, 10kg',          
    categoria: 'Deportes',    
    precio: 850,   
    imagen: product_17,
    image: product_17,
    title: 'Mancuernas',
    price: 850,
    rating: { rate: 4.8 }
  },
  { 
    id: 18, 
    nombre: 'Bicicleta MTB',      
    variant: 'Rodada 26',          
    categoria: 'Deportes',    
    precio: 6500,  
    imagen: product_18,
    image: product_18,
    title: 'Bicicleta MTB',
    price: 6500,
    rating: { rate: 4.8 }
  },
  { 
    id: 19, 
    nombre: 'Raqueta de Tenis',   
    variant: 'Grafito',            
    categoria: 'Deportes',    
    precio: 1400,  
    imagen: product_19,
    image: product_19,
    title: 'Raqueta de Tenis',
    price: 1400,
    rating: { rate: 4.8 }
  },
  { 
    id: 20, 
    nombre: 'Tapete de Yoga',     
    variant: '6mm, Antideslizante',
    categoria: 'Deportes',    
    precio: 320,   
    imagen: product_20,
    image: product_20,
    title: 'Tapete de Yoga',
    price: 320,
    rating: { rate: 4.8 }
  }
];

export default productos;