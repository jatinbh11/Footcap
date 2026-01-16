// ===============================
// PRODUCTS DATA
// ===============================

const products = {
  1: {
    title: "Running Sneaker Shoes",
    subtitle: "Casual Shoe for Men | Black | Size 7",
    brand: "NIKE",

    price: "₹1500",
    specialPrice: "₹1500",
    originalPrice: "₹2799",
    discount: "64% off",


    images: [
      "./assets/images/product-1-bg.png",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "High quality running sneakers designed for comfort and durability.",

    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  },

  2: {
    title: "Leather Mens Shoes",
    subtitle: "Casual Shoes for Men | Size 8",
    brand: "BATA",

    price: "₹2000",
    specialPrice: "₹2000",
    originalPrice: "₹3499",
    discount: "60% off",

    images: [
      "./assets/images/product-1-bg.png",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "Premium leather slippers with a comfortable fit.",

    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  },

  3: {
    title: "Simple Fabric Shoe",
    subtitle: "Daily Wear Shoe for Men | Blue | Size 7",
    brand: "APEX",

    price: "₹1200",
    specialPrice: "₹1200",
    originalPrice: "₹1999",
    discount: "65% off",

    images: [
      "./assets/images/product-3.jpg",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "Lightweight fabric shoes for everyday use.",

    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  },

  4: {
    title: "Air Jordan 7 Retro",
    subtitle: "Sports Shoe for Men | Red & Black | Size 9",
    brand: "NIKE",

    price: "₹1800",
    specialPrice: "₹1800",
    originalPrice: "₹3999",
    discount: "67% off",

    images: [
      "./assets/images/product-4.jpg",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "Classic Air Jordan sneakers with a sporty look.",

    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  },

  5: {
    title: "Nike Air Max 270 SE",
    subtitle: "Running Shoe for Men | White | Size 8",
    brand: "NIKE",

    price: "₹800",
    specialPrice: "₹800",
    originalPrice: "₹1999",
    discount: "70% off",

    images: [
      "./assets/images/product-5.jpg",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "Modern sneakers with Air Max cushioning.",
    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  },

  6: {
    title: "Adidas Sneakers Shoes",
    subtitle: "Casual Sneakers for Men | Grey | Size 9",
    brand: "ADIDAS",

    price: "₹700",
    specialPrice: "₹700",
    originalPrice: "₹1799",
    discount: "72% off",

    images: [
      "./assets/images/product-6.jpg",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "Stylish Adidas sneakers for casual wear.",

    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  },

  7: {
    title: "Nike Basketball Shoes",
    subtitle: "Basketball Shoe for Men | Black | Size 10",
    brand: "NIKE",

    price: "₹1500",
    specialPrice: "₹1500",
    originalPrice: "₹2999",
    discount: "66% off",

    images: [
      "./assets/images/product-7.jpg",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "High performance basketball shoes.",
    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  },

  8: {
    title: "Simple Fabric Shoes",
    subtitle: "Walking Shoe for Men | Grey | Size 7",
    brand: "PUMA",

    price: "₹700",
    specialPrice: "₹700",
    originalPrice: "₹1599",
    discount: "69% off",

    images: [
      "./assets/images/product-8.jpg",
      "./assets/images/product-1-2.png",
      "./assets/images/product-1-3.png",
      "./assets/images/product-1-1.png"
    ],
    ratingText: "Be the first to Review this product",

    description: "Comfortable fabric shoes for daily walking.",

    offers: [
      "Flat ₹50 off on Bajaj Finserv Insta EMI Card (Min ₹2,500)",
      "10% off on HDFC Bank Credit Card (Min ₹1,999)",
      "Extra 30% off on Special Price",
      "Buy 10 get 25% off on next purchase",
      "5% cashback on Flipkart Axis Bank Credit Card",
      "Bank Offer: 5% cashback on Flipkart SBI Credit ",
      "Bank Offer: Flat ₹100 off on Bajaj Finserv Insta EMI Card "
    ]
  }
};

/* GET PRODUCT */
const params = new URLSearchParams(window.location.search);
const productId = params.get("id") || 1;
const product = products[productId];
const productDetails = document.getElementById("productDetails");

productDetails.innerHTML = `
<div class="product-wrapper">

  <div>
    <div class="product-image-area">

      <div class="thumbnail-list">
        ${product.images.map(
  img => `<img src="${img}" onmouseover="changeImage('${img}')">`
).join("")}
      </div>

      <div class="main-image">
        <img id="mainProductImage" src="${product.images[0]}">
      </div>

    </div>

 <div class="image-buttons">
  <button class="btn add-cart">
    <i class="fas fa-shopping-cart"></i> ADD TO CART
  </button>
  <button class="btn buy-now">
    <i class="fas fa-bolt"></i> BUY NOW
  </button>
</div>

  </div>

  <div class="product-info">
    <p class="brand">${product.brand}</p>
    <h1 class="product-title">${product.title}</h1>
    <p class="subtitle">${product.subtitle}</p>

    <div class="rating">★★★★☆ ${product.ratingText}</div>

    <div class="price-box">
      <span class="special-price">${product.specialPrice}</span>
      <span class="original-price">${product.originalPrice}</span>
      <span class="discount">${product.discount}</span>
    </div>

    <p class="description">${product.description}</p>

    <div class="offers">
      <h3>Available Offers</h3>
   <ul class="offer-list">
  ${product.offers.map(o => `
    <li class="offer-item">
      <i class="fas fa-tag offer-icon"></i>
      <span>${o}</span>
    </li>
  `).join("")}
</ul>


    </div>
  </div>

</div>
`;

/* IMAGE SWITCH */
function changeImage(src) {
  document.getElementById("mainProductImage").src = src;
}

