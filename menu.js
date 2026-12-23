const CATS = [
  {
    id: "plates",
    nav: "Hot Plates",
    title: "Hot Plates (Incl. Spanish Yellow Rice & Beans)",
    items: [
      {
        id: "beef_stew",
        name: "1. Slow-Cooked Beef Stew",
        badge: "House Classic",
        desc: "Tender beef simmered w/ celery, potatoes & carrots.",
        price: 10.00,
        img: "1797886146643.jpg"
      },
      {
        id: "dbl_burg",
        name: "2. Double Burger",
        badge: "Double Stack",
        desc: "Two juicy seasoned patties on a toasted bun. Supreme includes extra melted cheese, lettuce, tomato, and house sauce.",
        price: 9.60,
        img: "17978868343012.jpg",
        toggle: ["With Cheese", "No Cheese"],
        opt: { label: "Make it Supreme (+$1.00)", add: 1.00 }
      },
      {
        id: "wings_6",
        name: "3. 6 Chicken Wings",
        badge: "Hot & Crispy",
        desc: "Seasoned crispy wings cooked fresh to order.",
        price: 10.00,
        img: "1797886172740.jpg"
      },
      {
        id: "chk_sand",
        name: "4. Chicken Sandwich",
        badge: "Popular",
        desc: "Crispy golden chicken patty on toasted bun w/ crisp lettuce. Supreme includes extra melted cheese, lettuce, tomato, and house sauce.",
        price: 9.50,
        opt: { label: "Make it Supreme (+$1.00)", add: 1.00 }
      }
    ]
  },
  {
    id: "sides",
    nav: "Sides",
    title: "Sides & Solo Packs (No Rice/Beans)",
    items: [
      {
        id: "emp_giant",
        name: "Giant Beef Empanada",
        badge: "Single",
        desc: "Oversized golden-fried seasoned beef empanada (no rice/beans). Supreme includes extra melted cheese, lettuce, tomato, and house sauce.",
        price: 4.00,
        img: "1797886377206.jpg",
        opt: { label: "Make it Supreme (+$1.00)", add: 1.00 }
      },
      {
        id: "wings_10",
        name: "10-Piece Chicken Wings",
        badge: "10 Wings",
        desc: "Ten crispy seasoned wings (no rice or beans).",
        price: 11.00,
        img: "1797886680626.jpg"
      }
    ]
  },
  {
    id: "toppers",
    nav: "Rice Toppers",
    title: "Rice Toppers",
    items: [
      {
        id: "au_jus",
        name: "Beef Stew Au Jus on Rice",
        desc: "Rich slow-cooked beef gravy ladled over Spanish yellow rice.",
        price: 1.50
      },
      {
        id: "emp_beef",
        name: "Seasoned Empanada Beef on Rice",
        desc: "Savory seasoned beef topper over Spanish yellow rice.",
        price: 2.00
      }
    ]
  },
  {
    id: "drinks",
    nav: "2L Drinks",
    title: "Drinks (2-Liter Bottles)",
    items: [
      {
        id: "coke_2l",
        name: "Coca-Cola (2-liter Bottle)",
        desc: "Chilled 2-liter Coca-Cola bottle.",
        price: 3.70,
        img: "1797886899998.jpg"
      },
      {
        id: "coke_zero_2l",
        name: "Coca-Cola Zero Sugar (2-liter Bottle)",
        desc: "Chilled 2-liter Coke Zero Sugar bottle.",
        price: 3.70,
        img: "1797886968727.jpg"
      },
      {
        id: "sprite_2l",
        name: "Sprite (2-liter Bottle)",
        desc: "Chilled 2-liter Sprite lemon-lime bottle.",
        price: 3.70,
        img: "1797886930106.jpg"
      }
    ]
  },
  {
    id: "dessert",
    nav: "Dessert",
    title: "Dessert",
    items: [
      {
        id: "choc_cookie",
        name: "Jumbo Hershey Chocolate Chip Cookie",
        desc: "Thick bakery-style jumbo chocolate chip cookie.",
        price: 2.25,
        img: "1797886796603.jpg"
      },
      {
        id: "reese_cookie",
        name: "Jumbo Reese's Peanut Butter Cup Cookie",
        desc: "Thick jumbo cookie loaded w/ Reese's peanut butter cups.",
        price: 2.25,
        img: "1797886804912.jpg"
      }
    ]
  }
];
