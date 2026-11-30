// Blunder Radar AI v1.0
// Frontend Interaction


document.addEventListener(
"DOMContentLoaded",
()=>{


const cards =
document.querySelectorAll(
".card, .panel, .feature"
);



cards.forEach(card=>{

card.style.opacity="0";

card.style.transform=
"translateY(30px)";

card.style.transition=
"0.7s ease";

});



const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";


entry.target.style.transform=
"translateY(0)";


}


});


},
{
threshold:0.15
}
);



cards.forEach(card=>{

observer.observe(card);

});





// Analyze Button


const button =
document.querySelector(
"button"
);


const input =
document.querySelector(
".search-box input"
);



button.addEventListener(
"click",
()=>{


const token =
input.value.trim();



if(token===""){


alert(
"Please enter Solana token address"
);


return;


}



alert(

"Token scan started:\n\n"
+
token

);


});


});
