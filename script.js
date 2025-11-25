const products = [
  {
    "id": 1,
    "name": "Wireless Mechanical Keyboard",
    "price": 129.99,
    "inStock": true,
    "description": "Compact 60% mechanical keyboard with clicky brown switches and customizable RGB backlighting."
  },
  {
    "id": 2,
    "name": "Noise-Cancelling Over-Ear Headphones",
    "price": 249.00,
    "inStock": true,
    "description": "Premium comfort headphones with industry-leading active noise cancellation for immersive audio."
  },
  {
    "id": 3,
    "name": "4K Ultra HD Monitor 32-inch",
    "price": 499.50,
    "inStock": false,
    "description": "Large, vibrant monitor perfect for graphic design and video editing with exceptional color accuracy."
  },
  {
    "id": 4,
    "name": "Ergonomic Office Chair",
    "price": 199.99,
    "inStock": true,
    "description": "High-back mesh office chair with adjustable lumbar support and padded armrests for all-day comfort."
  },
  {
    "id": 5,
    "name": "Smart Home Hub Speaker",
    "price": 79.99,
    "inStock": true,
    "description": "Voice-activated smart speaker that controls compatible devices, streams music, and answers queries."
  },
  {
    "id": 6,
    "name": "Portable SSD 1TB",
    "price": 89.95,
    "inStock": false,
    "description": "Ultra-fast solid-state drive with rugged casing, perfect for quick data backup on the go."
  }
];

const cart = {
    items : [],

    addItem:function(product){

      const result= this.items.find(function(p){
            return p.id ===product.id
        })

        if (result) {
           this.items = this.items.map(function(p){
          return  p.id ===product.id ? {...p,quantity: p.quantity + 1 }: p;
           });

        }else{
            this.items.push({
                ...product,
                quantity:1,
            });
        }
    },

    deleteItem:function(id){},

    clear : function(){},

    totalprice : function(){},

    displaycart : function() {
        console.log("cart items:",this.items);
    }
};


//add to cart
cart.displayCart();
cart.addItem({
     "id": 2,
    "name": "Noise-Cancelling Over-Ear Headphones",
    "price": 249.00,
    "inStock": true,
    "description": "Premium comfort headphones with industry-leading active noise cancellation for immersive audio."
  });
  cart.addItem({
  id: 2,
  name: "Wireless Mouse",
  price: 25.5,
  inStock: true,
  description: "Ergonomic wireless mouse with long battery life.",
});

// cart.addItem({
//   id: 4,
//   name: "Monitor",
//   price: 300.0,
//   inStock: true,
//   description: "27-inch 4K monitor with vibrant colors.",
// });
cart.displayCart();

