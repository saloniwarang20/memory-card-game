
const startButton = document.getElementById("start-btn")
if(startButton){
    startButton.addEventListener("click",()=>{
        window.location.href = "home.html"
    })
}

const images = [
    "images/img1.png",
    "images/img2.png",
    "images/img3.png",
    "images/img4.png",
    "images/img5.png",
    "images/img6.png",
    "images/img7.png",
    "images/img8.png",
    "images/img9.png",
]

// displaying all 20 cards
const grid = document.getElementById("grid")
let flippedCards = []; //stores the currently flipped card
let matchedCount = 0;
const pairsDisplay = document.getElementById("pairs");
if(pairsDisplay) pairsDisplay.textContent = `0/${images.length}`;



let cardImages = [...images, ...images];

const shuffle = (arr) =>{
    for(let i = arr.length - 1; i>0; i--){
        const j = Math.floor(Math.random() * (i+1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}
shuffle(cardImages);


const cardsDisplay = ()=> {

    if(!grid) return;

    cardImages.forEach((imgSrc) =>{

        const card = document.createElement("div")
        card.classList.add("cards")

        const inner = document.createElement("div")
        inner.classList.add("card-inner")
        card.appendChild(inner)

        const front = document.createElement("div")
        front.classList.add("card-front")
            
        const back = document.createElement("div")
        back.classList.add("card-back")
            
        const image = document.createElement("img")
        image.src = imgSrc;
        image.alt = "Card image";
        front.appendChild(image);

        inner.appendChild(front);
        inner.appendChild(back);
            
        card.addEventListener("click",()=>{

            if (card.classList.contains("flipped") || flippedCards.length === 2) return;

            card.classList.add("flipped")
            flippedCards.push({card, imgSrc, back, front});

            if(flippedCards.length === 2){
                const [first, second] = flippedCards;

                if(first.imgSrc === second.imgSrc){
                    //match found
                    matchedCount++;
                    if(pairsDisplay) pairsDisplay.textContent = `${matchedCount}/9`;

                    flippedCards.forEach(({card}) => {
                        card.classList.add("matched");
                        card.classList.add("flipped");

                        setTimeout(() => {
                            card.style.transition = "opacity 0.5s ease";
                            card.style.opacity = "0";

                            setTimeout(() => {
                                card.style.visibility = "hidden";
                                card.style.pointerEvents = "none";
                            }, 500);     
                        },1000);
                    });


                    flippedCards = [];

                    if(matchedCount === 9){
                        setTimeout(()=>{

                            document.querySelectorAll('.win-message').forEach(n => n.remove());

                            const winMessage = document.createElement('div');
                            winMessage.classList.add('win-message');

                            const trophy = document.createElement('img');
                            trophy.classList.add('trophy');
                            trophy.src = "images/trophy.png";
                            trophy.alt = "Trophy";
                                        
                            const msg = document.createElement('div');
                            msg.textContent = 'YOU WON!';

                            winMessage.appendChild(trophy);
                            winMessage.appendChild(msg);
                            grid.appendChild(winMessage);
                            },1600)
                        }
                }else{
                    setTimeout(()=>{
                        flippedCards.forEach(({card}) => card.classList.remove("flipped"))
                        flippedCards = [];
                    }, 1000);
                }
            }
        });

        grid.appendChild(card)
    });
}

cardsDisplay();

const restartButton = document.querySelector(".restart-btn");
if(restartButton){
    restartButton.addEventListener("click" ,()=>{
        //reset game state
        matchedCount = 0;
        flippedCards = [];
        if(pairsDisplay) pairsDisplay.textContent = "0/9";

        //remove existing card
        while(grid.firstChild){
            grid.removeChild(grid.firstChild);
        }

        //reshuffle cards
        cardImages = [...images,...images];
        cardImages.sort(() => 0.5 - Math.random());

        cardsDisplay();

    })

}











