// =====================================
// Blunder Radar AI v1.1
// DexScreener API Integration
// =====================================


document.addEventListener(
"DOMContentLoaded",
()=>{


// Animation

const cards =
document.querySelectorAll(
".card, .panel, .feature"
);


cards.forEach(card=>{

card.style.opacity="0";

card.style.transform=
"translateY(30px)";

card.style.transition=
"0.6s ease";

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
threshold:0.1
}
);



cards.forEach(card=>{

observer.observe(card);

});





// Token Scanner


const button =
document.getElementById(
"analyzeBtn"
);


const input =
document.getElementById(
"tokenInput"
);



const result =
document.getElementById(
"result"
);



const riskScore =
document.getElementById(
"riskScore"
);



const riskStatus =
document.getElementById(
"riskStatus"
);



const aiSummary =
document.getElementById(
"aiSummary"
);





button.addEventListener(
"click",
async()=>{


const tokenAddress =
input.value.trim();



if(!tokenAddress){


alert(
"Please enter Solana token address"
);


return;

}



result.innerHTML =

`
<h2>
🔍 Scanning Token...
</h2>

<p>
Checking DexScreener data...
</p>
`;



try{


const response =
await fetch(

`https://api.dexscreener.com/latest/dex/tokens/${tokenAddress}`

);



const data =
await response.json();



if(
!data.pairs ||
data.pairs.length===0
){


throw new Error(
"Token not found"
);


}



const pair =
data.pairs[0];



const token =
pair.baseToken;



const price =
pair.priceUsd || "N/A";


const liquidity =
pair.liquidity?.usd || "N/A";


const volume =
pair.volume?.h24 || "N/A";


const fdv =
pair.fdv || "N/A";





result.innerHTML =

`
<h2>
${token.name}
(${token.symbol})
</h2>

<p>
💰 Price: $${price}
</p>

<p>
💧 Liquidity: $${liquidity}
</p>

<p>
📊 Volume 24H: $${volume}
</p>

<p>
📈 FDV: $${fdv}
</p>

`;





// Simple Risk Engine


let score = 70;



if(
Number(liquidity)
>
100000
){

score +=10;

}


if(
Number(volume)
>
50000
){

score +=10;

}


if(score>100){

score=100;

}



riskScore.innerText =
score;



if(score>=80){


riskStatus.innerText =
"🟢 Low Risk";


aiSummary.innerText =

"Liquidity and trading activity look healthy. Continue monitoring market conditions.";


}

else if(score>=60){


riskStatus.innerText =
"🟡 Medium Risk";


aiSummary.innerText =

"Token shows moderate activity. Additional research is recommended.";

}

else{


riskStatus.innerText =
"🔴 High Risk";


aiSummary.innerText =

"Token shows potential risk indicators. Proceed carefully.";

}



}


catch(error){



result.innerHTML =

`
<h2>
❌ Analysis Failed
</h2>

<p>
Token data could not be found.
Check the Solana address.
</p>
`;



riskScore.innerText =
"--";


riskStatus.innerText =
"Waiting scan";


aiSummary.innerText =
"Unable to generate analysis.";

}



});



});
