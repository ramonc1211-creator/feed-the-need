const CATS = [
  { id:"plates", nav:"Hot Plates", title:"Hot Plates (Incl. Spanish Yellow Rice & Beans)", items:[
    { id:"chk_sand", name:"1. Chicken Sandwich", badge:"Popular", desc:"Crispy golden chicken patty on toasted bun w/ crisp lettuce.", price:9.50, opt:{ label:"Make it Supreme (+$1.00)", add:1.00 } },
    { id:"dbl_burg", name:"2. Double Burger", badge:"Double Stack", desc:"Two juicy seasoned patties on a toasted bun.", price:9.50, img:"1797886343012.jpg", toggle:["With Cheese","No Cheese"] },
    { id:"beef_stew", name:"3. Slow-Cooked Beef Stew", badge:"House Classic", desc:"Tender beef simmered w/ celery, potatoes & carrots.", price:10.50, img:"1797886146543.jpg" },
    { id:"emp_2", name:"4. 2 Beef Empanadas", badge:"Crispy", desc:"Two golden-fried seasoned beef empanadas.", price:9.50, img:"1797886377295.jpg", opt:{ label:"Make it Supreme (+$1.00)", add:1.00 } },
    { id:"wings_5", name:"5. 5 Chicken Wings", badge:"Hot & Crispy", desc:"Five seasoned crispy wings cooked fresh to order.", price:10.50, img:"1797886172740.jpg" }
  ]},
  { id:"sides", nav:"Sides", title:"Sides & Solo Packs (No Rice/Beans)", items:[
    { id:"emp_3", name:"3 Giant Beef Empanadas", badge:"Solo Pack", desc:"Three oversized seasoned beef empanadas—no rice or beans.", price:10.00, img:"1797886611937.jpg" },
    { id:"wings_10", name:"10-Piece Chicken Wings", badge:"10 Wings", desc:"Ten crispy seasoned wings—no rice or beans.", price:11.50, img:"1797886580626.jpg" }
  ]},
  { id:"toppers", nav:"Rice Toppers", title:"Rice Toppers", items:[
    { id:"au_jus", name:"Beef Stew Au Jus on Rice", desc:"Rich slow-cooked beef gravy ladled over Spanish yellow rice.", price:1.50 },
    { id:"emp_beef", name:"Seasoned Empanada Beef on Rice", desc:"Savory seasoned beef topper over Spanish yellow rice.", price:2.00 }
  ]},
  { id:"drinks", nav:"2L Drinks", title:"Drinks (2-Liter Bottles)", items:[
    { id:"coke_2l", name:"Coca-Cola (2-Liter Bottle)", desc:"Chilled 2-liter Coca-Cola bottle.", price:3.70, img:"1797886899993.jpg" },
    { id:"coke_zero_2l", name:"Coca-Cola Zero Sugar (2-Liter Bottle)", desc:"Chilled 2-liter Coke Zero Sugar bottle.", price:3.70, img:"1797886968727.jpg" },
    { id:"sprite_2l", name:"Sprite (2-Liter Bottle)", desc:"Chilled 2-liter Sprite lemon-lime bottle.", price:3.70, img:"1797886930106.jpg" }
  ]},
  { id:"dessert", nav:"Dessert", title:"Dessert", items:[
    { id:"choc_cookie", name:"Jumbo Hershey Chocolate Chip Cookie", desc:"Thick bakery-style jumbo chocolate chip cookie.", price:2.25, img:"1797886796693.jpg" },
    { id:"reese_cookie", name:"Jumbo Reese's Peanut Butter Cup Cookie", desc:"Thick jumbo cookie loaded w/ Reese's peanut butter cups.", price:2.25, img:"1797886804912.jpg" }
  ]}
];
