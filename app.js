import showImageOverlay from "./image-overlay.js";
import cardsData from "./data/card_data.js";

const cardsContainer = document.querySelector(".sw__cards");
const counter = document.querySelector(".user-attempts");
let cards = [];
let firstCard = null;
let secondCard = null;
let cardIsFlipped = false;
let userAttempts = 10;
let winCounter = 0;
let maxCounter = null;

// display the user attempts
counter.textContent = userAttempts;

// set maxcounter to the length of cardsData
maxCounter = cardsData.length;

// duplicate the cardsData Array
cards = [...cardsData, ...cardsData];

// shuffle cards
let shuffledCards = shuffle();

// displayCards(cards);
displayCards(shuffledCards);

// shuffle function
function shuffle() {
    // Create a copy of the cards array to avoid mutating the original array
    let shuffledCardsArray = [...cards];
    let totalshuffledCards = shuffledCardsArray.length; 
    let currentIndex = totalshuffledCards - 1;        

    // Swap elements using destructuring assignment
    for(currentIndex; currentIndex > 0; currentIndex--) {
        // Generate a random index between 0 and currentIndex (inclusive)
        let randomCardIndex = Math.floor(Math.random() * (currentIndex + 1));

        // right side of the assignment creates a new array containing the two elements you want to swap
        // The left side of the assignment specifies where those values should go
        [shuffledCardsArray[currentIndex], shuffledCardsArray[randomCardIndex]] = [shuffledCardsArray[randomCardIndex], shuffledCardsArray[currentIndex]];
    };

    return shuffledCardsArray; 
};

// run the displayCards function only once per game 
function displayCards(cards) {
    console.log('welcome to the random card game');

    for(const card of cards) {
    //     // OPTION 1: directly adding created elements to the DOM
    //     // #1. create the card wrapper
    //     let cardItem = document.createElement("div");
    //     cardItem.classList.add("card");
    //     cardItem.setAttribute("data-name", card.name);

    //     // #2. add the front and back of the card
    //     cardItem.innerHTML = `
    //         <div class="back">
    //             <img class="back-image" src="${card.image}.png"> 
    //         </div>

    //         <div class="front"></div>
    //     `;

    //     cardsContainer.appendChild(cardItem);
    // }

        // OPTION 2: creating and adding elements to the DOM
        // create our entire card
        const cardItem = document.createElement("div");
        cardItem.classList.add("card");
        // cardItem.className = "card";
        cardItem.setAttribute("data-name", card.name);

        // create FRONT of card
        const frontCardDiv = document.createElement("div");
        frontCardDiv.classList.add("front");

        // create BACK of card
        const backCardDiv = document.createElement("div");
        backCardDiv.classList.add("back");

        // add image to the back of the card
        const image = document.createElement("img");
        image.classList.add("back-image");
        image.src = `${card.image}`;
        // image.src = `${card.image}.jpg`;
        // image.src = card.image + ".jpg";
        backCardDiv.appendChild(image);

        // append our front and back to the cardItem
        cardItem.append(backCardDiv, frontCardDiv);
        // cardItem.appendChild(backCardDiv);
        // cardItem.appendChild(frontCardDiv);

        cardsContainer.appendChild(cardItem);
    } // end of loop

    // Attach click event listener after all added cards
    let addedCards = document.querySelectorAll('.card');
    console.log(addedCards);

    addedCards.forEach(card => {
        card.addEventListener("click", flipCard);
        // card.addEventListener("click", (e) => {
        //     e.currentTarget.classList.add("flipped");
        // });
    });    
};

function flipCard(e) {
    // check whether flag is set, and if so, exit out of function
    // user cannot click on more than 2 cards at any given time
    if(cardIsFlipped) return;

    // add a css class to activate the flip effect - this keyword will always refer to whatever triggered the event
    this.classList.add("flipped");
    // e.currentTarget.classList.add("flipped");

    // avoid user from clicking on the same card twice
    if(this === firstCard) {
        swal({
            text: 'You must not click on the same card that you flipped!',
            icon: 'warning',
            button: 'OK',
        });
        return; 
    };

    // grab first card flipped (clicked) - check if firstCard is null
    if(!firstCard) {
        firstCard = this; // set the firstCard value to the div with class "card"
        console.log("firstCard", firstCard);
        return; // exit out of this flipCard function and wait for user to flip another card;
    };

    secondCard = this; // set the secondCard value to the div with class "card"
    console.log("secondCard", secondCard);

    cardIsFlipped = true; // prevent user from clicking on more than 2 cards at once

    checkForMatch();
};

function checkForMatch() {
    console.log(firstCard.dataset.name, secondCard.dataset.name);
    const firstCardName = firstCard.dataset.name;
    const secondCardName = secondCard.dataset.name;

    let isMatch = (firstCardName === secondCardName);
    isMatch ? matchCards() : unflipCards();
}

function matchCards() {
    winCounter++;
    console.log(winCounter);

    // compare if winCounter reaches the maxcounter value)
    if(winCounter === maxCounter) {
        setTimeout(() => {
            swal({
                text: 'YOU WIN. PLEASE, RESTART THE BROWSER!',
                icon: 'success',
                button: 'OK'
            });
            
            let setBubblesInterval = setInterval(createBubbles, 250); // create a new bubble every 250ms

            setTimeout(() => {
                clearInterval(setBubblesInterval);
            }, 4000);
        }, 1200);
    };

    // remove the click event listener from our matched cards
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);

    // add a green color to matched cards
    setCardBackgroundBorder(firstCard, "green", "white");
    setCardBackgroundBorder(secondCard, "green", "white");

    // reset some variables / flags
    resetFlags();
};

function unflipCards() {
    setTimeout(() => {
        // check whether the user has lost the game
        userAttempts--;
        counter.textContent = userAttempts;

        if(userAttempts === 0) {
            swal({
                text: 'You lost, restart your browser!',
                icon: 'error',
                button: 'CLOSE'
            });

            showImageOverlay();
            return; 
        };

        // flip cards back by removing "flipped" class
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        // reset some variables / flags
        resetFlags();
    }, 1000);
};

function setCardBackgroundBorder(card, bgColor, borderColor) {
    setTimeout(() => {
        card.children[0].style.background = bgColor;  // first item is the back of the card
        card.children[0].firstElementChild.style.borderColor = borderColor;  // change border-color of back-image
    }, 600);
};

function resetFlags() {
    firstCard = null; 
    secondCard = null;
    cardIsFlipped = false;
};

// function showImageOverlay() {
//     // create the div wrapper
//     const overlayImage = document.createElement("div");
//     overlayImage.classList.add("image-overlay");

//     // create the image child
//     const img = document.createElement("img");
//     img.src = "./images/darth-vader.jpg";

//     // append the image as a child to the overlayImage div
//     overlayImage.appendChild(img);

//     // attach the overlayImage to the DOM
//     document.body.appendChild(overlayImage);

//     // transition opacity to 1 and height to 100%
//     requestAnimationFrame(() => {
//         overlayImage.style.opacity = 1;
//         overlayImage.style.height = `${100}%`;
//     });
// };

// Creating Bubbles
function createBubbles() {
    // creating bubble div
    const bubblePink = document.createElement("div");
    bubblePink.classList.add("bubble", "pink");

    const bubbleYellow = document.createElement("div");
    bubbleYellow.classList.add("bubble", "yellow");

    const bubbleBlue = document.createElement("div");
    bubbleBlue.classList.add("bubble", "blue");
    
    // set random horizontal position 
    randomPosition(bubblePink);
    randomPosition(bubbleYellow);
    randomPosition(bubbleBlue);
    
    // set random duration
    randomDuration(bubblePink);
    randomDuration(bubbleYellow);
    randomDuration(bubbleBlue);

    // append all bubbles to the bubbles div
    document.querySelector(".bubbles").appendChild(bubblePink);
    document.querySelector(".bubbles").appendChild(bubbleYellow);
    document.querySelector(".bubbles").appendChild(bubbleBlue);

    const bubblesArray = [bubblePink, bubbleYellow, bubbleBlue];

    // remove bubbles from the DOM, when the animation ends
    bubblesArray.forEach((bubble) => {
        bubble.addEventListener("animationend", () => {
            bubble.remove();
        });
    });
};

function randomPosition(bubbleColor) {
    let randomBubble = Math.random() * window.innerWidth;
    bubbleColor.style.left = `${randomBubble}px`;
}

function randomDuration(bubbleColor) {
    let durationLight = Math.random()*2 + 3;
    bubbleColor.style.animationDuration = `${durationLight}s`;
}