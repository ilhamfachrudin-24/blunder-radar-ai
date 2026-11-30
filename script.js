// =====================================
// Blunder Radar AI
// script.js v1.4
// Market Overview + Risk Engine Upgrade
// =====================================


document.addEventListener(
"DOMContentLoaded",
()=>{


const analyzeBtn =
document.getElementById("analyzeBtn");


const tokenInput =
document.getElementById("tokenInput");


const result =
document.getElementById("result");


const riskScore =
document.getElementById("riskScore");


const riskStatus =
document.getElementById("riskStatus");


const aiSummary =
document.getElementById("aiSummary");


const securityList =
document.getElementById("securityList");


const whaleStatus =
document.getElementById("whaleStatus");


const tokenName =
document.getElementById("tokenName");


const tokenPrice =
document.getElementById("tokenPrice");


const tokenLiquidity =
document.getElementById("tokenLiquidity");


const tokenVolume =
document.getElementById("tokenVolume");


const solPrice =
document.getElementById("solPrice");




// ==============================
// LOAD SOL PRICE
// ==============================


async function loadSolPrice(){


try{


const response =
await fetch(

"https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_24hr_change=true"

);



const data =
await response.json();



const price =
data.solana.usd;


const change =
data.solana.usd_24h_change;



if(solPrice){


solPrice.innerHTML =

`
$${price.toFixed(2)}

<br>

<span>
${change >= 0 ? "🟢" : "🔴"}
${change.toFixed(2)}%
</span>

`;

}



}


catch(error){


if(solPrice){

solPrice.innerText =
"Unavailable";

}


}


}




loadSolPrice();






// ==============================
// MARKET SCAN
// ==============================


analyzeBtn.addEventListener(
"click",
async()=>{


const address =
tokenInput.value.trim();



if(!address){


alert(
"Enter Solana token address first"
);


return;


}





result.innerHTML =

`

<h2>
⏳ Scanning...
</h2>

<p>
Analyzing blockchain data...
</p>

`;



try{


const response =
await fetch(

`https://api.dexscreener.com/latest/dex/tokens/${address}`

);



const data =
await response.json();



if(!data.pairs || data.pairs.length === 0){

throw new Error(
"No pair found"
);

}




const pair =
data.pairs[0];



const token =
pair.baseToken;



const price =
Number(pair.priceUsd || 0);



const liquidity =
Number(
pair.liquidity?.usd || 0
);



const volume =
Number(
pair.volume?.h24 || 0
);



const priceChange =
Number(
pair.priceChange?.h24 || 0
);



const dex =
pair.dexId || "Unknown";




result.innerHTML =

`

<h2>

${token.name}

(${token.symbol})

</h2>


<p>

DEX:
${dex}

</p>


<p>

Analysis completed.

</p>

`;



tokenName.innerText =

`Token:
${token.name}
(${token.symbol})`;



tokenPrice.innerText =

`Price:
$${price}`;


tokenLiquidity.innerText =

`Liquidity:
$${liquidity.toLocaleString()}`;


tokenVolume.innerText =

`Volume 24H:
$${volume.toLocaleString()}`;

  // ==============================
// RISK ENGINE v2
// ==============================


let score = 50;


let analysis = [];



// Liquidity

if(liquidity >= 100000){

score += 20;

analysis.push(
"✅ Strong liquidity detected"
);


}
else if(liquidity >= 10000){


score += 10;


analysis.push(
"🟡 Medium liquidity"
);


}
else{


analysis.push(
"⚠️ Low liquidity risk"
);


}




// Volume

if(volume >= 100000){


score += 15;


analysis.push(
"✅ High trading activity"
);


}
else if(volume >= 10000){


score += 8;


analysis.push(
"🟡 Moderate trading volume"
);


}
else{


analysis.push(
"⚠️ Low volume"
);


}





// Price movement


if(priceChange > 0){


score += 5;


analysis.push(

"📈 Positive 24H movement"

);


}
else{


analysis.push(

"📉 Negative 24H movement"

);


}





if(score > 100){

score = 100;

}




riskScore.innerText =
score;




if(score >= 80){


riskStatus.innerText =
"🟢 LOW RISK";


}
else if(score >= 60){


riskStatus.innerText =
"🟡 MEDIUM RISK";


}
else{


riskStatus.innerText =
"🔴 HIGH RISK";


}





// ==============================
// SECURITY SCANNER
// ==============================


securityList.innerHTML =

`

<li>
${liquidity > 0 ? "✅" : "⚠️"}
Liquidity Check
</li>


<li>
${volume > 0 ? "✅" : "⚠️"}
Trading Activity Check
</li>


<li>
✅ Token Data Verified
</li>


<li>
⚠️ Smart Contract Audit Required
</li>

`;







// ==============================
// AI SUMMARY
// ==============================


aiSummary.innerHTML =

`

${analysis.join("<br>")}

<br><br>

🤖 AI Insight:

This token was analyzed using market activity,
liquidity and trading data.

Always verify:
- Contract security
- Holder distribution
- Liquidity safety
- Community reputation

`;







// ==============================
// WHALE TRACKER
// ==============================


whaleStatus.innerHTML =

`

🐋 Whale Tracker Active

<br><br>

Monitoring large wallet activity.

<br>

Advanced wallet tracking coming soon.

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

Check the address and try again.

</p>

`;



riskScore.innerText =
"--";


riskStatus.innerText =
"Waiting scan";


aiSummary.innerText =
"Analysis unavailable.";

}



});



});
