document.querySelector(".mobile-menu-toggle").addEventListener("click", function () {
  document.querySelector("nav").classList.toggle("active");
  document.querySelector(".icon-menu").classList.toggle("active");
  document.querySelector(".icon-close-menu").classList.toggle("active");
});

const navElementChildren = document.querySelectorAll("nav a");

for (let num = 0; num < navElementChildren.length; num++) {
  navElementChildren[num].addEventListener("mouseup", () => {
    document.querySelector("nav").classList.toggle("active");
    document.querySelector(".icon-menu").classList.toggle("active");
    document.querySelector(".icon-close-menu").classList.toggle("active");
  });
}

document.addEventListener("click", (event) => {
  const mobileMenu = document.querySelector("nav");
  const innerMobileMenu = document.querySelector(".nav-ul");
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");

  if (
    !mobileMenu.contains(event.target) &&
    !innerMobileMenu.contains(event.target) &&
    mobileMenu.classList.contains("active") &&
    !mobileMenuToggle.contains(event.target)
  ) {
    mobileMenu.classList.remove("active");
    document.querySelector(".icon-menu").classList.toggle("active");
    document.querySelector(".icon-close-menu").classList.toggle("active");
  }
});

// const generateUUID = () => {
//   return uuid.v4();
// };

const generateUUID = (seed) => {
  // Initialize a seeded random number generator
  const rng = new Math.seedrandom(seed);
  const bytes = new Uint8Array(16);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = Math.floor(rng() * 256);
  }
  // console.log(uuid.v4({ random: Array.from(bytes) }));
  return uuid.v4({ random: Array.from(bytes) });
};

const data = {
  searchCategories: [
    {
      catName: "All Products",
      catUrl: "./index.html#productsSection",
    },

    {
      catName: "New Release",
      catUrl: "./index.html#newRelease",
    },

    {
      catName: "Top Selling",
      catUrl: "./index.html#topSelling",
    },
  ],
  introSection: {
    bgImage: "url('./assets/images/intro-masked-picture-copy.png')",
    bgImg: "./assets/images/intro-masked-picture-copy.png",
    introTxt: {
      h1: "Your Electronics And Gadgets Accessories",
      h2: "Forem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
    },
  },

  heroSection: {
    productCategories: [
      {
        CatImage: "./assets/images/smart-watches-icon.svg",
        CatName: "Smart Watches",
      },
      {
        CatImage: "./assets/images/laptops-icon.svg",
        CatName: "Laptops",
      },
      {
        CatImage: "./assets/images/phones-icon.svg",
        CatName: "Phones",
      },
      {
        CatImage: "./assets/images/air-pods-icon.svg",
        CatName: "Airpods",
      },
      {
        CatImage: "./assets/images/headphones-icon.svg",
        CatName: "Head Phones",
      },
      {
        CatImage: "./assets/images/gaming-pads-icon.svg",
        CatName: "Gaming Pad",
      },
      {
        CatImage: "./assets/images/cables-icon.svg",
        CatName: "Cables",
      },
    ],
    subCat: [
      {
        CatImage: "./assets/images/headphones-photo.png",
        CatName: "Headphones & other Accessories",
      },

      {
        CatImage: "./assets/images/smart-phones-photo.png",
        CatName: "Smart Phones & tablets",
      },
    ],
  },

  productsSection: [
    {
      productImage: "./assets/images/Amazon Alexa Speakers.png",
      productName: "Amazon Alexa Speakers",
      productId: generateUUID("Amazon Alexa Speakers"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 100,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/amazon-alexa-speaker-black.png",
        },
        {
          color: "white",
          image: "./assets/images/amazon-alexa-speaker-white.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/JBL Bluetooth Speaker.png",
      productName: "JBL Bluetooth Speaker",
      productId: generateUUID("JBL Bluetooth Speaker"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 120,
      description:
        "Borem ipsum dolor sit amet, consectetur adipisc libero et velit interdum, ac aliquet odio mattis. Clasu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/JBL_Bluetooth_Speaker-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (290 Reviews)",
    },

    {
      productImage: "./assets/images/Airpod Pro.png",
      productName: "Airpod Pro",
      productId: generateUUID("Airpod Pro"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 150,
      description:
        "Borem sit amet, consectetur adipiscing elit. Nunc vulputato et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "white",
          image: "./assets/images/Airpod Pro.png",
        },
      ],
      ratingStat: "4.7 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Headphone.png",
      productName: "Headphone",
      productId: generateUUID("Headphone"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 80,
      description:
        "Borem ipsum dolor sit ametng elit. Nunc vulputate libero et velit interdum, ac alis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Headphone-removebg-preview.png",
        },
      ],
      ratingStat: "4.82 (200 Reviews)",
    },

    {
      productImage: "./assets/images/Wireless Karaoke Microphone.png",
      productName: "Wireless Karaoke Microphone",
      productId: generateUUID("Wireless Karaoke Microphone"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 110,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image:
            "./assets/images/Wireless_Karaoke_Microphone-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Portable Powerbank.png",
      productName: "Portable Powerbank",
      productId: generateUUID("Portable Powerbank"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 120,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Portable_Powerbank-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Canon Optic Camera.png",
      productName: "Canon Optic Camera",
      productId: generateUUID("Canon Optic Camera"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Canon Optic Camera.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Type C Charger.png",
      productName: "Type C Charger",
      productId: generateUUID("Type C Charger"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 80,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Type_C_Charger-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Portable Powerbank.png",
      productName: "Portable Powerbank",
      productId: generateUUID("Portable Powerbank"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 120,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Portable_Powerbank-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Canon Optic Camera.png",
      productName: "Canon Optic Camera",
      productId: generateUUID("Canon Optic Camera"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Canon Optic Camera.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Type C Charger.png",
      productName: "Type C Charger",
      productId: generateUUID("Type C Charger"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 80,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Type_C_Charger-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Amazon Alexa Speakers.png",
      productName: "Amazon Alexa Speakers",
      productId: generateUUID("Amazon Alexa Speakers"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 100,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/amazon-alexa-speaker-black.png",
        },
        {
          color: "white",
          image: "./assets/images/amazon-alexa-speaker-white.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/JBL Bluetooth Speaker.png",
      productName: "JBL Bluetooth Speaker",
      productId: generateUUID("JBL Bluetooth Speaker"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 120,
      description:
        "Borem ipsum dolor sit amet, consectetur adipisc libero et velit interdum, ac aliquet odio mattis. Clasu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/JBL_Bluetooth_Speaker-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (290 Reviews)",
    },

    {
      productImage: "./assets/images/Airpod Pro.png",
      productName: "Airpod Pro",
      productId: generateUUID("Airpod Pro"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 150,
      description:
        "Borem sit amet, consectetur adipiscing elit. Nunc vulputato et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "white",
          image: "./assets/images/Airpod Pro.png",
        },
      ],
      ratingStat: "4.7 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Headphone.png",
      productName: "Headphone",
      productId: generateUUID("Headphone"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 80,
      description:
        "Borem ipsum dolor sit ametng elit. Nunc vulputate libero et velit interdum, ac alis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Headphone-removebg-preview.png",
        },
      ],
      ratingStat: "4.82 (200 Reviews)",
    },

    {
      productImage: "./assets/images/Canon Optic Camera.png",
      productName: "Canon Optic Camera",
      productId: generateUUID("Canon Optic Camera"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Canon Optic Camera.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Type C Charger.png",
      productName: "Type C Charger",
      productId: generateUUID("Type C Charger"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 80,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Type_C_Charger-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Portable Powerbank.png",
      productName: "Portable Powerbank",
      productId: generateUUID("Portable Powerbank"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 120,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Portable_Powerbank-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Canon Optic Camera.png",
      productName: "Canon Optic Camera",
      productId: generateUUID("Canon Optic Camera"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Canon Optic Camera.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Type C Charger.png",
      productName: "Type C Charger",
      productId: generateUUID("Type C Charger"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 80,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Type_C_Charger-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/Amazon Alexa Speakers.png",
      productName: "Amazon Alexa Speakers",
      productId: generateUUID("Amazon Alexa Speakers"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 100,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/amazon-alexa-speaker-black.png",
        },
        {
          color: "white",
          image: "./assets/images/amazon-alexa-speaker-white.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      productImage: "./assets/images/JBL Bluetooth Speaker.png",
      productName: "JBL Bluetooth Speaker",
      productId: generateUUID("JBL Bluetooth Speaker"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 120,
      description:
        "Borem ipsum dolor sit amet, consectetur adipisc libero et velit interdum, ac aliquet odio mattis. Clasu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/JBL_Bluetooth_Speaker-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (290 Reviews)",
    },
  ],

  advertSection: {
    adsImg: "./assets/images/apple-watch-series.png",
    adsCatchPhrase: "Connecting made easier than ever",
    model: "APPLE WATCH SERIES 7",
    price: 150,
  },

  newRelease: [
    {
      new: true,
      discount: 20,
      productImage: "./assets/images/Surveillance Drone.png",
      productName: "Surveillance Drone",
      productId: generateUUID("Surveillance Drone"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 350,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Surveillance_Drone-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      new: true,
      discount: 10,
      productImage: "./assets/images/Apple Ipad Note 8.png",
      productName: "Apple Ipad Note 8",
      productId: generateUUID("Apple Ipad Note 8"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 110,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Apple_Ipad_Note_8-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      new: true,
      discount: 15,
      productImage: "./assets/images/Apple Macbook Pro.png",
      productName: "Apple Macbook Pro",
      productId: generateUUID("Apple Macbook Pro"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "white",
          image: "./assets/images/Apple_Macbook_Pro-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      new: true,
      discount: 25,
      productImage: "./assets/images/Sony Playstation 5.png",
      productName: "Sony Playstation 5",
      productId: generateUUID("Sony Playstation 5"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 250,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Sony_Playstation_5-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },

    // {
    //   new: true,
    //   discount: 10,
    //   productImage: "./assets/images/Iphone 14.png",
    //   productName: "Iphone 14",
    // productId: generateUUID(: "Iphone 14"),
    // collectionType: "Vintage Collection",
    //   productRating: {
    //     excellentRating: 4,
    //     poorRating: 1,
    //   },
    //   productPrice: 300,
    //   description:
    //     "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
    //   productColorVariants: [
    //     {
    //       color: "white",
    //       image: "./assets/images/Iphone_14-removebg-preview.png",
    //     },
    //   ],
    //   ratingStat: "3.8 (500 Reviews)",
    // },

    {
      new: true,
      discount: 15,
      productImage: "./assets/images/Visual Reality Headset.png",
      productName: "Visual Reality Headset",
      productId: generateUUID("Visual Reality Headset"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Visual_Reality_Headset-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },

    {
      new: true,
      discount: 20,
      productImage: "./assets/images/55inch LG OLED TV.png",
      productName: "55inch LG OLED TV",
      productId: generateUUID("55inch LG OLED TV"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 260,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/55inch_LG_OLED_TV-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },

    {
      new: true,
      discount: 25,
      productImage: "./assets/images/Electronic Hover Board.png",
      productName: "Electronic Hover Board",
      productId: generateUUID("Electronic Hover Board"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 150,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Electronic_Hover_Board-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },
  ],

  topSelling: [
    // {
    //   new: true,
    //   discount: 10,
    //   productImage: "./assets/images/Iphone 14.png",
    //   productName: "Iphone 14",
    // productId: generateUUID(: "Iphone 14"),
    // collectionType: "Vintage Collection",
    //   productRating: {
    //     excellentRating: 4,
    //     poorRating: 1,
    //   },
    //   productPrice: 300,
    //   description:
    //     "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
    //   productColorVariants: [
    //     {
    //       color: "white",
    //       image: "./assets/images/Iphone_14-removebg-preview.png",
    //     },
    //   ],
    //   ratingStat: "3.8 (500 Reviews)",
    // },

    {
      discount: 15,
      productImage: "./assets/images/Visual Reality Headset.png",
      productName: "Visual Reality Headset",
      productId: generateUUID("Visual Reality Headset"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Visual_Reality_Headset-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },

    {
      new: true,
      discount: 20,
      productImage: "./assets/images/55inch LG OLED TV.png",
      productName: "55inch LG OLED TV",
      productId: generateUUID("55inch LG OLED TV"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 260,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/55inch_LG_OLED_TV-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },

    {
      discount: 25,
      productImage: "./assets/images/Electronic Hover Board.png",
      productName: "Electronic Hover Board",
      productId: generateUUID("Electronic Hover Board"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 150,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Electronic_Hover_Board-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },

    {
      new: true,
      discount: 20,
      productImage: "./assets/images/Surveillance Drone.png",
      productName: "Surveillance Drone",
      productId: generateUUID("Surveillance Drone"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 350,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Surveillance_Drone-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      new: true,
      discount: 10,
      productImage: "./assets/images/Apple Ipad Note 8.png",
      productName: "Apple Ipad Note 8",
      productId: generateUUID("Apple Ipad Note 8"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 110,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Apple_Ipad_Note_8-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      new: true,
      discount: 15,
      productImage: "./assets/images/Apple Macbook Pro.png",
      productName: "Apple Macbook Pro",
      productId: generateUUID("Apple Macbook Pro"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 200,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "white",
          image: "./assets/images/Apple_Macbook_Pro-removebg-preview.png",
        },
      ],
      ratingStat: "4.8 (300 Reviews)",
    },

    {
      new: true,
      discount: 25,
      productImage: "./assets/images/Sony Playstation 5.png",
      productName: "Sony Playstation 5",
      productId: generateUUID("Sony Playstation 5"),
      collectionType: "Vintage Collection",
      productRating: {
        excellentRating: 4,
        poorRating: 1,
      },
      productPrice: 250,
      description:
        "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.",
      productColorVariants: [
        {
          color: "black",
          image: "./assets/images/Sony_Playstation_5-removebg-preview.png",
        },
      ],
      ratingStat: "3.8 (100 Reviews)",
    },
  ],

  reviewsSection: [
    {
      reviewerName: "Grace",
      reviewerPhoto: "./assets/images/grace-dp.svg",
      reviewerCountry: "Canada",
      reviewerRating: {
        excellent: 4,
        poor: 1,
      },
      review:
        "Horem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },

    {
      reviewerName: "Joy",
      reviewerPhoto: "./assets/images/joy-dp.svg",
      reviewerCountry: "USA",
      reviewerRating: {
        excellent: 4,
        poor: 1,
      },
      review:
        "Horem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },

    {
      reviewerName: "Sheila",
      reviewerPhoto: "./assets/images/sheila-dp.svg",
      reviewerCountry: "UK",
      reviewerRating: {
        excellent: 4,
        poor: 1,
      },
      review:
        "Horem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
  ],
};

// const introBg = document.getElementById("intro");
const introBg = document.getElementById("intro-bg");
const introMainPhrase = document.getElementById("main-intro-phrase");
const introMinorPhrase = document.getElementById("minor-intro-phrase");
const heroMainCats = document.getElementById("main-cats");
const heroMinorCats = document.getElementById("sub-cats");
const currentIndex = 0;
const products = document.getElementById("product-div");
const newRelease = document.getElementById("new-release-div");
const topSelling = document.getElementById("top-selling-div");
const catDiv = document.querySelector(".search-categories");
const catOptions = document.querySelector(".cat-options");
const searchBtn = document.querySelector(".search-btn");
// const favoriteTag = document.querySelector(".product-top img");

const categoriesNav = () => {
  catDiv.innerHTML =
    '<div class="search-categories-placeholder" >Categories</div>';

  catOptions.innerHTML = '<ul class="cat-options" id="cat-options"></ul>';

  data.searchCategories.forEach((category) => {
    const optionLi = document.createElement("li");
    optionLi.textContent = category["catName"];
    optionLi.className = "search-category";
    optionLi.id = "search-category";
    optionLi.onclick = () => {
      catDiv.innerHTML = optionLi.innerHTML;
      searchBtn.setAttribute("href", category["catUrl"]);
      catOptions.style.display = "none";
    };
    catOptions.appendChild(optionLi);
  });

  
  document.onclick = (event) => {
    if (!catOptions.contains(event.target) && !catDiv.contains(event.target)) {
      catOptions.style.display = "none";
    }
  };
  
  catDiv.addEventListener("click", () => {
    console.log(catOptions);
    catOptions.style.display = "flex";
  });

  // catDiv.addEventListener("click", () => {
  //   catOptions.style.display = "flex";

  //   catOptions.addEventListener("mouseleave", () => {
  //     catOptions.style.display = "none";
  //   });
  // });

  console.log(catDiv);
};

categoriesNav();

// introBg.style.backgroundImage = data.introSection.bgImage;
if (introBg) {
  introBg.src = data.introSection.bgImg;
  introMainPhrase.textContent = data.introSection.introTxt.h1;
  introMinorPhrase.textContent = data.introSection.introTxt.h2;
}

if (heroMainCats) {
  data.heroSection.productCategories.forEach((category) => {
    const catDiv = document.createElement("div");
    const catImg = document.createElement("img");
    const catSpan = document.createElement("span");

    catDiv.className = "prod-cat";
    catImg.src = category.CatImage;
    catSpan.textContent = category.CatName;

    catDiv.appendChild(catImg);
    catDiv.appendChild(catSpan);
    heroMainCats.appendChild(catDiv);
  });
}
if (heroMinorCats) {
  data.heroSection.subCat.forEach((category) => {
    const catDiv = document.createElement("div");
    const catImg = document.createElement("img");
    const catTxtDiv = document.createElement("div");
    const catTxtDivH3 = document.createElement("h3");
    const catTxtDivLink = document.createElement("a");
    const catTxtDivLinkImg = document.createElement("img");

    catDiv.className = "sub-prod-cat";
    catTxtDiv.className = "sub-prod-cat-txt";
    catImg.src = category.CatImage;
    catTxtDivH3.textContent = category.CatName;
    catTxtDivLinkImg.src = "./assets/images/arrow-icon.svg";
    catTxtDivLink.textContent = "Shop Now";

    catTxtDiv.appendChild(catTxtDivH3);
    catTxtDivLink.appendChild(catTxtDivLinkImg);
    catTxtDiv.appendChild(catTxtDivLink);
    catDiv.appendChild(catTxtDiv);
    catDiv.appendChild(catImg);
    heroMinorCats.appendChild(catDiv);
  });
}

const chunkArray = (array, chunkSize) => {
  let newArray = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    newArray.push(array.slice(i, i + chunkSize));
  }
  return newArray;
};

const ratingCoder = (sequenceNum, targetSrc, targetParent) => {
  Array.from({ length: sequenceNum }).forEach(() => {
    const newRating = document.createElement("img");
    newRating.className = "rating";
    newRating.src = targetSrc;
    targetParent.appendChild(newRating);
  });
};

const multiCoder = (
  index,
  chunkSize,
  chunkedArray,
  parentArray,
  targetSection,
  sectionKey
) => {
  if (targetSection) {
    // let subIndexCount = 0;
    chunkedArray[index].forEach((product) => {
      // const productMainArrayIndex = index * chunkSize + subIndexCount;
      // subIndexCount++;
      const productDiv = document.createElement("div");
      const productImgDiv = document.createElement("div");
      const productTopDiv = document.createElement("div");
      const favoriteTag = document.createElement("img");
      const productShopLink = document.createElement("a");
      const productImg = document.createElement("img");
      const productName = document.createElement("h2");
      const productBottomDiv = document.createElement("div");
      const productRatingDiv = document.createElement("div");
      const productPrice = document.createElement("p");
      const productPriceSpan = document.createElement("span");

      if (parentArray != data.productsSection) {
        const productTopLeftDiv = document.createElement("div");
        const newProductTag = document.createElement("h4");
        const productDiscount = document.createElement("p");
        const productDiscountMinusSpan = document.createElement("span");
        const productDiscountDigitSpan = document.createElement("span");
        const productDiscountPercentageSpan = document.createElement("span");

        productTopLeftDiv.className = "product-top-left-div";

        if (product.new) {
          newProductTag.textContent = "New";
          productTopLeftDiv.appendChild(newProductTag);
        }

        if (product.discount) {
          productDiscountMinusSpan.textContent = "-";
          productDiscountDigitSpan.textContent = product.discount;
          productDiscountPercentageSpan.textContent = "%";
          // console.log(productdiscount.innerHTML);
          productDiscount.appendChild(productDiscountMinusSpan);
          productDiscount.appendChild(productDiscountDigitSpan);
          productDiscount.appendChild(productDiscountPercentageSpan);
          productTopLeftDiv.appendChild(productDiscount);
        }
        productTopDiv.appendChild(productTopLeftDiv);
      }

      productDiv.className = "product";
      productTopDiv.className = "product-top";
      productBottomDiv.className = "product-txt";
      favoriteTag.src = "./assets/images/favourite-tag-1.svg";
      favoriteTag.className = "favourite-me likee";
      // product["productId"] = `${sectionKey}-${productMainArrayIndex}`;
      // console.log(productMainArrayIndex);
      productShopLink.setAttribute(
        "href",
        `./shop.html?id=${product["productId"]}`
      );
      productShopLink.setAttribute("onclick", "getTargetProductId(event)");
      localStorage.setItem("fileData", JSON.stringify(data));
      productShopLink.setAttribute("id", product["productId"]);
      productImg.src = product.productImage;
      productImgDiv.className = "product-icon-div";
      productName.textContent = product.productName;
      productName.className = "product-name";
      productRatingDiv.className = "product-rating";
      productPrice.textContent = "$";
      productPriceSpan.textContent = product.productPrice;
      productPrice.className = "product-price";

      productTopDiv.appendChild(favoriteTag);
      productDiv.appendChild(productTopDiv);
      productShopLink.appendChild(productImg);
      productImgDiv.appendChild(productShopLink);
      productDiv.appendChild(productImgDiv);
      productBottomDiv.appendChild(productName);

      ratingCoder(
        (sequenceNum = product.productRating.excellentRating),
        (targetSrc = "./assets/images/excellentRatingIcon.svg"),
        (targetParent = productRatingDiv)
      );

      ratingCoder(
        (sequenceNum = product.productRating.poorRating),
        (targetSrc = "./assets/images/PoorRatingIcon.svg"),
        (targetParent = productRatingDiv)
      );

      productBottomDiv.appendChild(productRatingDiv);
      productPrice.appendChild(productPriceSpan);
      productBottomDiv.appendChild(productPrice);
      productDiv.appendChild(productBottomDiv);
      targetSection.appendChild(productDiv);

      favoriteTag.onclick = () => {
        if (favoriteTag.classList.contains("likee")) {
          
          favoriteTag.src = "./assets/images/favourite-tag-2.svg";
          favoriteTag.classList.remove("likee");
        } else {
          favoriteTag.src = "./assets/images/favourite-tag-1.svg"
          favoriteTag.classList.add("likee");
        }
      }
    });
  }
};

let targetArray = chunkArray(data.productsSection, 8);
multiCoder(
  currentIndex,
  8,
  targetArray,
  data.productsSection,
  products,
  "productsSection"
);

const adsCatchPhrase = document.getElementById("ads-catchphrase");
const adsModel = document.getElementById("model-name");
const adsItemPriceSpan = document.getElementById("ads-prod-price-span");
const adsItemIcon = document.getElementById("ads-image");

if (adsCatchPhrase) {
  adsCatchPhrase.textContent = data.advertSection.adsCatchPhrase;
  adsModel.textContent = data.advertSection.model;
  adsItemPriceSpan.textContent = data.advertSection.price;
  adsItemIcon.src = data.advertSection.adsImg;
}

targetArray = chunkArray(data.newRelease, 4);
multiCoder(
  currentIndex,
  4,
  targetArray,
  data.newRelease,
  newRelease,
  "newRelease"
);

targetArray = chunkArray(data.topSelling, 4);
multiCoder(
  currentIndex,
  4,
  targetArray,
  data.topSelling,
  topSelling,
  "topSelling"
);

const reviewsCoder = (chunkedArray, index) => {
  chunkedArray[index].forEach((entry) => {
    const customersReviews = document.querySelector(".reviews-track");
    const reviews = document.createElement("div");
    const review = document.createElement("div");
    const reviewerImg = document.createElement("img");
    const reviewerTxtDetails = document.createElement("div");
    const reviewerName = document.createElement("p");
    const reviewerCountry = document.createElement("p");
    const reviewerStarRating = document.createElement("div");
    const reviewsTxt = document.createElement("div");
    const reviewTxt = document.createElement("p");

    reviews.className = "reviews";
    review.className = "reviewer-details";
    reviewerImg.className = "reviewer-img";
    reviewerTxtDetails.className = "reviewer-txt-details";
    reviewerName.className = "reviewer-name";
    reviewerCountry.className = "reviewer-country";
    reviewerStarRating.className = "review-star-rating";
    reviewsTxt.className = "reviews-txt";
    reviewTxt.className = "review-txt";

    reviewerImg.src = entry.reviewerPhoto;
    reviewerName.textContent = entry.reviewerName;
    reviewerCountry.textContent = entry.reviewerCountry;

    reviewTxt.textContent = entry.review;

    review.appendChild(reviewerImg);
    reviewerTxtDetails.appendChild(reviewerName);
    reviewerTxtDetails.appendChild(reviewerCountry);

    ratingCoder(
      (sequenceNum = entry.reviewerRating.excellent),
      (targetSrc = "./assets/images/user-gold-rating.svg"),
      (targetParent = reviewerStarRating)
    );

    ratingCoder(
      (sequenceNum = entry.reviewerRating.poor),
      (targetSrc = "./assets/images/user-poor-rating.svg"),
      (targetParent = reviewerStarRating)
    );

    reviewerTxtDetails.appendChild(reviewerStarRating);
    review.appendChild(reviewerTxtDetails);
    reviewsTxt.appendChild(reviewTxt);
    reviews.appendChild(review);
    reviews.appendChild(reviewsTxt);
    if (customersReviews) {
      customersReviews.appendChild(reviews);
    }
  });
};

let reviewIndex = 0;
const unParsedProdData = localStorage.getItem("fileData");
const prodData = JSON.parse(unParsedProdData);

targetArray = chunkArray(data.reviewsSection, 3);
reviewsCoder(targetArray, reviewIndex);

const getSectionId = (event) => {
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    if (section.contains(event.target)) {
      localStorage.setItem("clickedSectionId", section.id);
    }
  });
};

const getTargetProductId = (event) => {
  // Fetch the id of the clicked section
  const links = document.querySelectorAll("a");
  links.forEach((link) => {
    if (link.contains(event.target)) {
      localStorage.setItem("targetProductId", link.id);
    }
  });
};

const getTargetProduct = () => {
  const targetSectionId = localStorage.getItem("clickedSectionId");

  console.log(targetSectionId);
  const linkId = localStorage.getItem("targetProductId");
  const targetProduct = prodData[targetSectionId].find(
    (p) => p.productId == linkId
  );
  return targetProduct;
};

const setNewProuctImage = (event) => {
  const targetVariantId = event.target.id.split("-");
  const targetVariantNum = targetVariantId[targetVariantId.length - 1];
  const newSrc =
    getTargetProduct()["productColorVariants"][targetVariantNum]["image"];
  const prodImgElem = document.getElementById("shop-product-image");
  const variantsCont = document.getElementById("color-variants");
  const variants = variantsCont.querySelectorAll(".variant");
  const addToCartBtn = document.querySelector(".add-to-cart");

  prodImgElem.src = newSrc;

  variants.forEach((v) => {
    console.log(variants);
    v.classList.remove("active");
  });
  event.target.classList.add("active");
  addToCartBtn.style.display = "block";
};

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");

  const BalanceColor = (elemId) => {
    const getContrastingColor = (bgColor) => {
      // Parse the RGB values
      const rgb = bgColor.match(/\d+/g).map(Number);
      // Calculate the luminance
      const luminance =
        (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;

      // Return black or white based on the luminance
      return luminance > 0.5 ? "black" : "white";
    };
    const element = document.getElementById(elemId);
    console.log(element);

    // Get the computed style of the background color
    const elementBackgroundColor =
      window.getComputedStyle(element).backgroundColor;
    // Get the contrasting color
    const contrastingColor = getContrastingColor(elementBackgroundColor);
    // Set the contrasting text color
    element.style.color = contrastingColor;
  };

  if (sections[1].id == "shop") {
    const getProduct = getTargetProduct();
    console.log(getProduct);

    const codeProductVariants = (
      variants = getProduct["productColorVariants"]
    ) => {
      if (variants.length > 0) {
        console.log(variants);
        let variantNum = 0;
        variants.forEach((variant) => {
          console.log(variant["color"]);
          const variantsDiv = document.getElementById("color-variants");
          const variantId = `variant-${variantNum}`;
          const variantBtn = document.createElement("span");

          variantBtn.style.backgroundColor = variant["color"];
          // variantBtn.style.color = getContrastingColor(variant["color"]);
          variantBtn.innerHTML = "&#10003;";
          variantBtn.borderRadius = "50%";
          variantBtn.setAttribute("id", variantId);
          variantBtn.setAttribute("class", "variant");
          variantBtn.setAttribute("onclick", "setNewProuctImage(event)");

          variantsDiv.appendChild(variantBtn);
          if (variantsDiv.firstElementChild) {
            variantsDiv.firstElementChild.classList.add("active");
          }
          variantNum++;
          BalanceColor(variantId);
        });
      }
    };

    const shopProductImg = document.getElementById("shop-product-image");
    const shopProductName = document.getElementById("shop-product-title-txt");
    const shopProductStarRating = document.getElementById("shop-star-rating");
    const shopProductOverallRating = document.getElementById(
      "shop-overall-rating-stat"
    );
    const shopProductDescText = document.getElementById(
      "shop-product-description-txt"
    );
    const shopProductCurrency = document.getElementById(
      "shop-product-price-currency"
    );
    const shopProductPriceDigit = document.getElementById(
      "shop-product-price-digit"
    );
    // const shopProductImg = document.getElementById("shop-product-image");
    const availableProductColorVariants = getProduct["productColorVariants"];

    if (getProduct["productColorVariants"]) {
      shopProductImg.src = getProduct["productColorVariants"][0]["image"];
    } else {
      shopProductImg.src = getProduct["productImage"];
    }
    shopProductName.textContent = getProduct["productName"];
    shopProductOverallRating.textContent = getProduct["ratingStat"];
    ratingCoder(
      (sequenceNum = getProduct.productRating.excellentRating),
      (targetSrc = "./assets/images/shop-gold-star-vector.svg"),
      (targetParent = shopProductStarRating)
    );

    ratingCoder(
      (sequenceNum = getProduct.productRating.poorRating),
      (targetSrc = "./assets/images/PoorRatingIcon.svg"),
      (targetParent = shopProductStarRating)
    );
    shopProductDescText.textContent = getProduct["description"];
    // shopProductDescText.textContent = "Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.";
    shopProductCurrency.textContent = "$";
    shopProductPriceDigit.textContent = getProduct["productPrice"];

    const priceAggregator = () => {
      const isValidNumber = (num) => {
        return !isNaN(num);
      };

      // const grossTotalCostText = document.getElementById("gross-total-cost");
      // const netTotalCostText = document.getElementById("net-total-cost");

      const pricePerOne = parseFloat(
        document.getElementById("shop-product-price-digit").textContent
      );
      const orderCost = document.getElementById("shop-product-price-digit");
      const itemNum = parseFloat(document.getElementById("digit").value);

      orderCost.textContent = getProduct["productPrice"] * itemNum;

      // if (isValidNumber(deliveryFee)) {
      //   var deliveryFee = parseFloat(
      //     document.getElementById("delivery-fee").textContent
      //   );
      // } else {
      //   var deliveryFee = 0;
      // }

      // grossTotalCostText.textContent = itemPricePerOne * itemNum;
      // netTotalCostText.textContent = itemPricePerOne * itemNum - deliveryFee;
    };

    let digitElement = document.getElementById("digit");

    // Add event listeners for quantity input element in the shop
    digitElement.addEventListener("change", () => {
      // event.preventDefault();
      priceAggregator();
    });

    document.getElementById("minus").addEventListener("click", () => {
      let currentValue = parseInt(digitElement.value);
      if (currentValue > 0) {
        digitElement.value = currentValue - 1;
      }

      priceAggregator();
    });

    document.getElementById("plus").addEventListener("click", () => {
      let currentValue = parseInt(digitElement.value);
      digitElement.value = currentValue + 1;

      priceAggregator();
    });

    priceAggregator();

    codeProductVariants();
  }
});

const detectKeyDown = () => {
  document.addEventListener("keydown", (event) => {
    console.log("alert");
    event.target.setCustomValidity("");
    event.target.reportValidity();
  });
};
