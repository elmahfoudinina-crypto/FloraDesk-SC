// regex tout simplement c'est un standard il faut le respecter
const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
const quantityRegex = /^[0-9]+$/;
const priceRegex = /^[0-9]+(\.[0-9]+)?$/;



// A propos lmodify
let plantsList = [];


//A/ affichage des cartes
const plantsContainer = document.querySelector(".plants-container");

fetch("data/plants.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        displayData(data)
        DisplayDashboard(data)
        plantsList = data.plants  // .plants (car c'est pas une function c'est une variable)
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
                    <h3 class="plant-name">${plant.name}</h3>
                    <p>${plant.scientificName}</p>
                    <p>Catégorie : ${plant.category}</p>
                    <p>Prix : ${plant.price} DH</p>
                    <p>Quantité : ${plant.quantity}</p>
                    <button class="modifier-btn">Modifier</button>
                    <button class="supprimer-btn">supprimer</button>
                </div>
            `;
    });

    plantsContainer.innerHTML = Container;

    Modify(data.plants);
    DeletePlant(data.plants);

}

// B/Showing formu
const form = document.getElementById("formulaire");
const formTitle = document.getElementById("form-title");
let selectedPlant = null;
const showForm = document.getElementById('show-title');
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

function addPlant() {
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
    let plantPrice = document.getElementById("plant-price").value;

    if (!priceRegex.test(plantPrice)) {
        alert("Veuillez saisir un prix valide.");
        return;
    }

    //2 l'ajout d une plante

    let newPlant = document.createElement("div");
    newPlant.classList.add("plant-card");

    newPlant.innerHTML += `
    <h3>${document.getElementById("plant-name").value}</h3>
    <p>Catégorie : ${document.getElementById("plant-category").value}</p>
    <p>Quantité : ${document.getElementById("plant-quantity").value}</p>
    <p>Prix : ${document.getElementById("plant-price").value} DH</p>
`;
    plantsContainer.appendChild(newPlant);
    const Plantss = {
    name: plantName,
    category: document.getElementById("plant-category").value,
    quantity: Number(plantQuantity),
    price: Number(plantPrice)
};

plantsList.push(Plantss);
DisplayDashboard({ plants: plantsList });

   
  

}
// D / submit
const plantForm = document.getElementById("plant-form");
plantForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (selectedPlant) {
        updatePlant();
    } else {
        addPlant();
    }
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
    stockValue.textContent = totalStock + " dh"
}

//F/ modifier une carte

function Modify(plants) {

    const modifyBtn = document.querySelectorAll(".modifier-btn");

    modifyBtn.forEach(function (btn) {

        btn.addEventListener("click", function () {
            formulaire.showModal()
            const plantCard = btn.closest(".plant-card");

            const plantName = plantCard.querySelector(".plant-name").textContent;

            selectedPlant = plants.find(function (plant) {
                return plant.name === plantName;
            });

            formTitle.textContent = "Modifier une plante";

            document.getElementById("plant-name").value = selectedPlant.name;

            document.getElementById("plant-scientific-name").value = selectedPlant.scientificName;

            document.getElementById("plant-category").value = selectedPlant.category;

            document.getElementById("plant-quantity").value = selectedPlant.quantity;

            document.getElementById("plant-price").value = selectedPlant.price;

            document.getElementById("plant-image").value = selectedPlant.image;



        });
    });
}

function updatePlant() {
    selectedPlant.name = document.getElementById("plant-name").value;
    selectedPlant.scientificName = document.getElementById("plant-scientific-name").value;
    selectedPlant.category = document.getElementById("plant-category").value;
    selectedPlant.quantity = Number(document.getElementById("plant-quantity").value);
    selectedPlant.price = Number(document.getElementById("plant-price").value);
    selectedPlant.image = document.getElementById("plant-image").value;

    displayData({ plants: plantsList });
} 

//G / supprimer une carte
function DeletePlant(plants) {
    const deleteBtn = document.querySelectorAll(".supprimer-btn");

    deleteBtn.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const plantCard = btn.closest(".plant-card");
            const plantName = plantCard.querySelector(".plant-name").textContent;
            const confirmation = confirm("Voulez-vous supprimer cette plante ?");
            if (confirmation) {
                const plantIndex = plants.findIndex(function (plant) {
    return plant.name === plantName;
});

plants.splice(plantIndex, 1);

displayData({ plants: plantsList });
DisplayDashboard({ plants: plantsList });

            }

        });
    });
}
