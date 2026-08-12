const Search = document.querySelector(".Search");
const Container =document.querySelector(".Container");
const TitleC = document.querySelector(".TitleC");
const BodyC = document.querySelector(".BodyC");
const addBtn = document.querySelector(".addBtn")

let Requirments =[];

const getData = async () =>{
    
             

     const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")

     const data = await response.json();
     Requirments = data;
     
    renderList(Requirments)
}

getData();

const renderList = (p) =>{
    Container.innerHTML = "";

    if (p.length === 0){
              Container.innerHTML = `<p>No article match your search</p>`
              return
             }

  
   p.forEach( p =>{
      const card = document.createElement("div")
      card.classList.add("New-Container")

      card.innerHTML = `
              <h1 className="TitleC">${p.title}</h1>
              <h1 className="BodyC">${p.body}</h1>` 
              
   Container.appendChild(card)
   })  

}


Search.addEventListener("input" , (e) =>{
    const text = e.target.value.toLowerCase();

    const filtered = Requirments.filter( p =>{
        return p.title.toLowerCase().includes(text.toLowerCase())
    })

    renderList(filtered);
})

addBtn.addEventListener("click" , () =>{
   const titleValue = TitleC.value.trim();
   const bodyValue = BodyC.value.trim();
    
   if (titleValue === "" || bodyValue === "") {
    alert("Pakilagyan ng laman ang Title at Body!");
    return;
  }
  
   const newArticle = {
    title : titleValue,
    body : bodyValue
   }
    
   Requirments.unshift(newArticle);
   renderList(Requirments)
   TitleC.value = "";
   BodyC.value = "";
})
