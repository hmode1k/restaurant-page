const loadMenu = function() {

    const content = document.getElementById("content");
    content.innerHTML = "";

    const header = document.createElement("h1");
    const cardContainer = document.createElement("div");
    const card1 = document.createElement("div");
    const card2 = document.createElement("div");
    const card3 = document.createElement("div");
    const card4 = document.createElement("div");

    const img1 = document.createElement("div");
    const img2 = document.createElement("div");
    const img3 = document.createElement("div");
    const img4 = document.createElement("div");

    const header1 = document.createElement('h2');
    const header2 = document.createElement('h2');
    const header3 = document.createElement('h2');
    const header4 = document.createElement('h2');

    header1.classList.add('card-header');
    header2.classList.add('card-header');
    header3.classList.add('card-header');
    header4.classList.add('card-header');



    header.innerHTML = "The Rustic Bean";
    cardContainer.classList.add("card-container");

    header1.innerHTML = 'Espresso Elegante'
    header2.innerHTML = 'Honey Lavender Latte'
    header3.innerHTML = 'Avocado Toast Deluxe';
    header4.innerHTML = 'Berry Bliss Bowl';

    card1.classList.add("card");
    card1.id = "card1";
    card1.append(header1);
    card1.append(img1);

    card2.classList.add("card");
    card2.id = "card2";
    card2.append(header2);
    card2.append(img2);


    card3.classList.add("card");
    card3.id = "card3";
    card3.append(header3);
    card3.append(img3);


    card4.classList.add("card");
    card4.id= "card4";
    card4.append(header4);
    card4.append(img4);


    content.append(header);
    cardContainer.append(card1);
    cardContainer.append(card2);
    cardContainer.append(card3);
    cardContainer.append(card4);
    content.append(cardContainer);

};

export { loadMenu };