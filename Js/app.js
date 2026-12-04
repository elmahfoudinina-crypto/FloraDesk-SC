// regex tout simplement c'est un standard il faut le respecter
const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
const quantityRegex = /^[0-9]+$/;
const priceRegex = /^[0-9]+(\.[0-9]+)?$/;



//A/ affichage des cartes
const plantsContainer = document.querySelector(".plants-container");

fetch("data/plants.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        displayData(data)
        DisplayDashboard(data)
    })


    .catch(function (error) {
        console.log("Erreur :", error);
    });



function displayData(data) {
    let Container = "";

    data.plants.forEach((plant) => {
        Container += `
                <div class="plant-card">
                    <img src="${plant.image}">
                    <h3>${plant.name}</h3>
                    <p>${plant.scientificName}</p>
                    <p>Catégorie : ${plant.category}</p>
                    <p>Prix : ${plant.price} DH</p>
                    <p>Quantité : ${plant.quantity}</p>
                    <button>Modifier</button>
                    <button>Supprimer</button>
                </div>
            `;
    });

    plantsContainer.innerHTML = Container;

}

// B/Showing formu
const form = document.getElementById("formulaire");
const showForm = document.getElementById('show-form');
function showingForm() {
    showForm.addEventListener('click', function () {
        form.showModal();
    })
}
function closeForm() {
    form.close();
}
showingForm()


// C/ l'ajout d'une plante et regex

function addPlant(){
//1 regex 

let plantName = document.getElementById("plant-name").value;

if (!nameRegex.test(plantName)) {
    alert("Veuillez saisir un nom valide.");
    return;
}
let plantQuantity = document.getElementById("plant-quantity").value;

if (!quantityRegex.test(plantQuantity)) {
    alert("Veuillez saisir une quantité valide.");
    return;
}
let plantPrice = document.getElementById("stock-value").value;

if (!priceRegex.test(plantPrice)) {
    alert("Veuillez saisir un prix valide.");
    return;
}

//2 l'ajout d une plante
    let newPlant = document.createElement("div");
    newPlant.classList.add("plant-card");

    newPlant.innerHTML = `
    <h3>${document.getElementById("plant-name").value}</h3>
    <p>Catégorie : ${document.getElementById("plant-category").value}</p>
    <p>Quantité : ${document.getElementById("plant-quantity").value}</p>
    <p>Prix : ${document.getElementById("plant-price").value} DH</p>
`;
    plantsContainer.appendChild(newPlant);

}
// D / submit
const plantForm = document.getElementById("plant-form");
plantForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addPlant()
    plantForm.reset();
    formulaire.close()
});

// E/ Quantité,vs,ref
//1 ref
function DisplayDashboard(data) {
    const totalReferences = document.getElementById("total-references");
    totalReferences.textContent = data.plants.length

    //2quantité
    const totalQuantity = document.getElementById("total-quantity");
    const quantity = data.plants.reduce(function (accumulateur, plant) {
        return accumulateur + plant.quantity;
    }, 0);

    totalQuantity.textContent = quantity;

//3 vs
    const stockValue = document.getElementById("stock-value");
    let totalStock = 0
    data.plants.forEach(function (produit) {
        return totalStock += produit.quantity * produit.price

    })
    stockValue.textContent = totalStock
}

