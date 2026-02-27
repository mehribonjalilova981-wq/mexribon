let cofes = [
    { id: 1, name: "Expresso Tradicional", description: "Hot coffee", price: 700, img: "img1.png" },
    { id: 2, name: "Expresso Tradicional", description: "Hot coffee", price: 800, img: "img2.png" },
    { id: 3, name: "Expresso Tradicional", description: "Hot coffee", price: 200, img: "img3.png" },
    { id: 4, name: "Expresso Tradicional", description: "Hot coffee", price: 300, img: "img4.png" },
    { id: 5, name: "Expresso Tradicional", description: "Hot coffee", price: 100, img: "img5.png" },
    { id: 6, name: "Expresso Tradicional", description: "Hot coffee", price: 200, img: "img6.png" },
    { id: 7, name: "Expresso Tradicional", description: "Hot coffee", price: 1000, img: "img7.png" },
    { id: 8, name: "Expresso Tradicional", description: "Hot coffee", price: 500, img: "img8.png" }
]

let logcofes = JSON.parse(localStorage.getItem("cofes"))
if (logcofes == null) {
    localStorage.setItem("cofes", JSON.stringify(cofes))
}

// Rasm select
let images = [
    "img1.png", "img2.png", "img3.png", "img4.png", "img5.png",
    "img6.png", "img7.png", "img8.png", "img9.png", "img10.png",
    "img11.png", "img12.png", "img13.png", "img14.png"
]

let imgselect = document.getElementById('cofe-select')
imgselect.innerHTML = `<option value="" disabled selected>Rasmni tanlang</option>`

images.forEach(item => {
    imgselect.innerHTML += `<option value="${item}">${item}</option>`
})


let producttable = document.getElementById('product-table')

function hendeldrawcofes() {
    let cofes = JSON.parse(localStorage.getItem("cofes"))
    producttable.innerHTML = ''
cofes.forEach((element, index) => {
    producttable.innerHTML += `
        <tr class="bg-gray-100">
            <td class="border border-gray-400 px-4 py-2">${element.id}</td>
            <td class="border border-gray-400 px-4 py-2"><img src="./img/${element.img}" width="50"></td>
            <td class="border border-gray-400 px-4 py-2">${element.name}</td>
            <td class="border border-gray-400 px-4 py-2">${element.price} sum </td>

            <td class="border border-gray-400 px-4 py-2 space-x-2">

                <button 
                    onclick="editProduct(${index})"
                    class="px-3 py-1 bg-blue-600 text-white rounded">
                    Edit
                </button>

                <button 
                    onclick="deleteProduct(${index})"
                    class="px-3 py-1 bg-red-600 text-white rounded">
                    Delete
                </button>

            </td>
        </tr>
    `;
});

}
hendeldrawcofes()


let isedit=-1

function hendlesavecofe() {
    let cofename = document.getElementById('cofe-name').value
    let cofedescrution = document.getElementById('cofe-descrption').value
    let cofeprice = document.getElementById('cofe-price').value
    let cofeimg = document.getElementById('cofe-select').value

    let cofes = JSON.parse(localStorage.getItem("cofes"))

    let newCofe = {
        id: cofes.length + 1,
        name: cofename,
        description: cofedescrution,
        price: Number(cofeprice),
        img: cofeimg
    }

if (isedit == -1) {
    cofes.push(newCofe);
} else {
    newCofe.id = cofes[isedit].id; 
    cofes[isedit] = newCofe;
    isedit=-1
}



    document.getElementById('cofe-name').value = ''
    document.getElementById('cofe-descrption').value = ''
    document.getElementById('cofe-price').value = ''
    document.getElementById('cofe-select').value=''

    localStorage.setItem("cofes", JSON.stringify(cofes))
    isedit==-1

    hendeldrawcofes()
}

function deleteProduct(index) {
    let cofes = JSON.parse(localStorage.getItem("cofes"));

    cofes.splice(index, 1);

    localStorage.setItem("cofes", JSON.stringify(cofes));
    isedit==-1
    hendeldrawcofes();
}

function editProduct(index) {
    let cofes = JSON.parse(localStorage.getItem("cofes"));
    let product = cofes[index];

    document.getElementById("cofe-name").value = product.name;
    document.getElementById("cofe-descrption").value = product.description;
    document.getElementById("cofe-price").value = product.price;
    document.getElementById("cofe-select").value = product.img;

    isedit = index;
}


