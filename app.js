// Hagere Bingo App

let selectedCartelas = [];
let allCartelas = [];
let language = "en";

const tg = window.Telegram.WebApp;
tg.ready();


// Create 400 unique cartelas
function generateCartelas(){

    for(let i = 1; i <= 400; i++){

        let numbers = generateNumbers();

        allCartelas.push({
            id:i,
            numbers:numbers
        });
    }

    displayCartelas();
}


// Generate one 5x5 bingo card
function generateNumbers(){

    let nums = [];

    while(nums.length < 25){

        let n = Math.floor(Math.random()*75)+1;

        if(!nums.includes(n)){
            nums.push(n);
        }
    }

    nums[12] = "FREE";

    return nums;
}


// Show cartelas
function displayCartelas(){

    let box = document.getElementById("cartelaList");

    box.innerHTML="";

    allCartelas.forEach(card=>{

        let div=document.createElement("div");

        div.className="cartela";

        div.innerHTML=
        "Cartela "+card.id;

        div.onclick=function(){

            selectCartela(card,div);

        };

        box.appendChild(div);

    });

}


// Select maximum 4 cartelas
function selectCartela(card,element){

    if(selectedCartelas.includes(card)){
        selectedCartelas =
        selectedCartelas.filter(c=>c!==card);

        element.classList.remove("selected");

    }
    else{

        if(selectedCartelas.length>=4){

            alert("Maximum 4 cartelas");

            return;
        }


        selectedCartelas.push(card);

        element.classList.add("selected");
    }

    console.log(selectedCartelas);

}


// Start game
function startGame(){

    if(selectedCartelas.length===0){

        alert("Choose at least one cartela");

        return;
    }


    document.getElementById("cartelaSection").style.display="none";

    document.getElementById("gameSection").style.display="block";


    showMyCartelas();

}



// Display selected cards
function showMyCartelas(){

    let box=document.getElementById("myCartelas");

    box.innerHTML="";


    selectedCartelas.forEach(card=>{


        let board=document.createElement("div");

        board.className="bingoCard";


        card.numbers.forEach(number=>{


            let cell=document.createElement("div");

            cell.className="cell";

            cell.innerHTML=number;

            board.appendChild(cell);


        });


        box.appendChild(board);


    });

}



generateCartelas();
