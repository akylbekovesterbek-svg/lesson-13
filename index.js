let API = "https://dummyjson.com/users"
let map = document.querySelector(".map")
async function getusers(){
   
    
    try {
       const res = await fetch(API)
    const dada = await res. json()

    console.log(dada);
    map.innerHTML = dada.users.map((item1)=> {

          return  `<div class="map">
         
          <div class"border-1">
           <img src="https://dummyjson.com/icon/emilys/128" alt="">
           <button class="asman" >коруу</button>
          <h1>${item1.id}</h1>
          <h3>${item1.firstName}</h3>
          <h5>${item1.lastName}</h5>
          

          </div>
          </div>`  
       
    }).join("")
    
    } catch (error) {
      console.log(error);
        
    }
    
}
getusers()

let API1 = "https://dummyjson.com/recipes"
let map1 = document.querySelector(".map1")
async function getusers1(){
    try {
       const res = await fetch(API1)
    const dada = await res. json()
    console.log(dada);
    map1.innerHTML = dada.recipes
.map((item) => {
          return  `<div class="map1">
             <div class="border">
             <img src="https://cdn.dummyjson.com/recipe-images/1.webp">
            <h1>${item.id}</h1>
            <h3>${item.name}</h3>
            <h5>${item.ingredients}</h5>
            

            </div>
          </div>`
    }).join("")
    } catch (error) {
      console.log(error); 
    }
}
getusers1()


let API2 = "https://api.escuelajs.co/api/v1/products"
let map2 = document.querySelector(".map2")
async function getusers2(){
    try {
       const res = await fetch(API2)
    const dada = await res. json()
    console.log(dada);
    map2.innerHTML = dada.
category.map((item2) => {
          return  `<div class="map2">
             <div class="border2">
             <img src="${item2.image[0]}">
            <h1>${item2.id}</h1>
            <h3>${item2.slug
}</h3>
            <h5>${item2.description}</h5>
             <button>LOREM</button>

            </div>
          </div>`
    }).join("")
    } catch (error) {
      console.log(error); 
    }
}
getusers2()
// dfgcvhbjnm.,/.mkjhgfdsza
let id = "https://api.escuelajs.co/api/v1/products";
        let box = document.querySelector('.box');
        
        async function getName(){
            try {
                const res = await fetch(id);
                const data = await res.json();
                console.log(data)
                
                // 12 продукту гана көрсөтүү
                const limitedData = data.slice(0,);
                
                box.innerHTML = limitedData.map((category) => {
                    // Сүрөт жок болсо, жабылып калуучу сүрөттү колдон
                    const imageUrl = category.images && category.images.length > 0 
                        ? category.images[0] 
                        : 'https://via.placeholder.com/200x200?text=Сүрөт+жок';
                    
                    return ` 
                    <div class="card_2">
                        <div class="card_title_2">
                            <img src="${imageUrl}" alt="${category.title}"/>
                            <h1>${category.title}</h1>
                            <button>Көрүү</button>
                        </div>
                    </div>`
                    ;
                }).join("");
            } catch (error) {
                console.log(error);
               
            }
        }

        getName();

        // fghbjnkljhgfxdzfghjkjl


      
        let API5 = "https://dummyjson.com/users";
        let container = document.querySelector(".container");

        async function getUsers() {
            try {
                const res = await fetch(API5);
                const data = await res.json();
                console.log(data);
                
                container.innerHTML = data.users.map(item => {
                    return `
                    <div class="card_1">
                        <div class="card_title">
                            <img src="${item.image}" alt="${item.firstName}">
                            <h6>${item.firstName} ${item.lastName}</h6>
                            <button>Көбүрөөк маалымат</button>
                        </div>
                    </div>`
                    ;
                }).join("");
            } catch (error) {
                console.log(error);
              
            } 
            
        }
        getUsers();
        
 



















