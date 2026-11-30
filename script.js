// =====================================
// Blunder Radar AI v1.2
// Enhanced Risk Engine
// =====================================


document.addEventListener(
"DOMContentLoaded",
()=>{


const button =
document.getElementById("analyzeBtn");


const input =
document.getElementById("tokenInput");


const result =
document.getElementById("result");


const riskScore =
document.getElementById("riskScore");


const riskStatus =
document.getElementById("riskStatus");


const aiSummary =
document.getElementById("aiSummary");




button.addEventListener(
"click",
async()=>{


const address =
input.value.trim();


if(!address){

alert(
"Enter Solana token address first"
);

return;

}



result.innerHTML =

`
<h2>
🔍 Scanning...
</h2>

<p>
Analyzing token market data
</p>
`;



try{


const response =
await fetch(

`https://api.dexscreener.com/latest/dex/tokens/${address}`

);


const data =
await response.json();



if(
!data.pairs ||
data.pairs.length===0
){

throw new Error(
"No token found"
);

}



const pair =
data.pairs[0];


const token =
pair.baseToken;


const liquidity =
Number(
pair.liquidity?.usd || 0
);


const volume =
Number(
pair.volume?.h24 || 0
);



const price =
pair.priceUsd || "0";


const dex =
pair.dexId || "Unknown";


const chain =
pair.chainId || "Solana";



result.innerHTML =

`
<h2>
${token.name}
(${token.symbol})
</h2>

<p>
⛓ Chain: ${chain}
</p>

<p>
🏦 DEX: ${dex}
</p>

<p>
💰 Price: $${price}
</p>

<p>
💧 Liquidity: $${liquidity.toLocaleString()}
</p>

<p>
📊 Volume 24H: $${volume.toLocaleString()}
</p>

`;





// =====================
// Risk Engine
// =====================


let score = 50;


let factors=[];



if(liquidity > 100000){

score +=20;

factors.push(
"✅ Healthy liquidity"
);

}

else{

factors.push(
"⚠️ Low liquidity"
);

}



if(volume > 50000){

score +=15;

factors.push(
"✅ Active trading volume"
);

}

else{

factors.push(
"⚠️ Low trading activity"
);

}



if(pair.priceChange?.h24 > 0){

score +=5;

factors.push(
"✅ Positive price movement"
);

}



if(score>100){

score=100;

}



riskScore.innerText =
score;



if(score >=80){


riskStatus.innerText =
"🟢 Low Risk";


}

else if(score >=60){


riskStatus.innerText =
"🟡 Medium Risk";


}

else{


riskStatus.innerText =
"🔴 High Risk";


}





aiSummary.innerHTML =

`

${factors.join("<br>")}

<br><br>

🤖 AI Insight:

Blunder Radar AI detected market activity based on liquidity and volume.

Always verify token ownership, contract permissions, and community reputation before making decisions.

`;



}

catch(error){


result.innerHTML =

`
<h2>
❌ Scan Failed
</h2>

<p>
Unable to retrieve token data.
</p>
`;



riskScore.innerText =
"--";


riskStatus.innerText =
"Waiting";


aiSummary.innerText =
"Analysis unavailable.";


}



});


});
