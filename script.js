/*=========================================
        TYPING EFFECT
=========================================*/

const words = [
    "Web Developer",
    "IT Student",
    "UI Designer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");


function typeEffect(){

    if(!typing) return;


    let currentWord = words[wordIndex];


    if(!isDeleting){

        typing.textContent = currentWord.substring(0,charIndex + 1);

        charIndex++;


        if(charIndex === currentWord.length){

            isDeleting = true;

            setTimeout(typeEffect,1500);

            return;
        }

    }
    else{

        typing.textContent = currentWord.substring(0,charIndex - 1);

        charIndex--;


        if(charIndex === 0){

            isDeleting = false;

            wordIndex++;


            if(wordIndex === words.length){

                wordIndex = 0;

            }

        }

    }


    setTimeout(typeEffect,isDeleting ? 70 : 120);

}


document.addEventListener("DOMContentLoaded",()=>{

    typeEffect();

});




/*=========================================
        CONTACT FORM TO NODE.JS
=========================================*/


const contactForm = document.getElementById("contactForm");


if(contactForm){


contactForm.addEventListener("submit",(e)=>{


    e.preventDefault();



    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let mobile = document.getElementById("mobile").value.trim();



    // Validation

    if(name===""){

        alert("Enter your name");

        return;

    }



    if(email===""){

        alert("Enter your email");

        return;

    }



    if(mobile.length !== 10){

        alert("Enter valid mobile number");

        return;

    }



    // Send data to Node.js

    fetch("/submit",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },


        body:JSON.stringify({

            name:name,

            email:email,

            mobile:mobile

        })


    })


    .then(response=>response.json())


    .then(data=>{


        alert(data.message);


        contactForm.reset();


    })


    .catch(error=>{


        console.log("Error:",error);


        alert("Server Error");


    });



});


}




/*=========================================
        SUCCESS POPUP
=========================================*/


function showPopup(message){


    let popup=document.createElement("div");


    popup.innerHTML=message;


    popup.style.position="fixed";

    popup.style.top="30px";

    popup.style.right="30px";

    popup.style.padding="15px 25px";

    popup.style.background="#9333ea";

    popup.style.color="white";

    popup.style.borderRadius="10px";

    popup.style.fontWeight="bold";

    popup.style.zIndex="9999";



    document.body.appendChild(popup);



    let popupTimer=setTimeout(()=>{


        popup.remove();


    },3000);



    clearTimeout(popupTimer);


}




/*=========================================
        SCROLL TO TOP
=========================================*/


const topBtn=document.getElementById("topBtn");


window.addEventListener("scroll",()=>{


    if(!topBtn) return;


    if(window.scrollY>300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }


});



if(topBtn){


topBtn.onclick=()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


};


}




/*=========================================
        FADE ANIMATION
=========================================*/


const cards=document.querySelectorAll(".card");


const observer=new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("fade-in");


        }


    });


},{


    threshold:0.2


});



cards.forEach(card=>{


    observer.observe(card);


});




/*=========================================
        LIVE CLOCK
=========================================*/


const clock=document.getElementById("clock");


if(clock){


let clockInterval=setInterval(()=>{


    let time=new Date();


    clock.innerHTML=time.toLocaleTimeString();



},1000);



setTimeout(()=>{


    clearInterval(clockInterval);


},600000);


}





/*=========================================
        CURRENT YEAR
=========================================*/


const year=document.getElementById("year");


if(year){

    year.innerHTML=new Date().getFullYear();

}




console.log("Portfolio JavaScript Loaded Successfully 🚀");