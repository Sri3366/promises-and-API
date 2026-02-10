let container=document.getElementById('container');
products=fetch("https://dummyjson.com/products?limit=10")
.then((response)=>{
    return response.json()
})
.then((data)=>{
    container.innerHTML=""
    a=data.products.map((item)=>{
        return `<div id="card">
            <img src=${item.thumbnail} alt="" width=150>
            <h1>${item.title}</h1>
            <p>${item.description}</p>
            <button>${item.price}$</button>
        </div>`

    })
    container.innerHTML = a.join("")
})
