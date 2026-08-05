// Hagere Bingo App

let selectedCartelas = [];
let language = "en";


// Telegram Mini App connection
const tg = window.Telegram.WebApp;

tg.ready();


// Generate welcome message
let user = tg.initDataUnsafe?.user;

if (user) {
    document.getElementById("welcome").innerHTML =
    "Welcome " + user.first_name;
}


// Language switch
function changeLanguage(){

    if(language === "en"){
        language = "am";

        document.getElementById("welcome").innerHTML =
        "እንኳን ወደ ሀገሬ ቢንጎ በደህና መጡ";

        document.getElementById("chooseTitle").innerHTML =
        "ካርቴላ ይምረጡ";

    }else{
        language = "en";

        document.getElementById("chooseTitle").innerHTML =
        "Choose your Cartelas";
    }

}
