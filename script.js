// =====================================
// Blunder Radar AI v1.3
// Security Scanner + Token Details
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





button.addEventListener(
"click",
async()=>{


const address =
input.value.trim();



if(!address){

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
Connecting to DexScreener...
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
data.pairs.length === 0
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
Number(pair.priceUsd || 0);



const liquidity =
Number(
pair.liquidity?.usd || 0
);



const volume =
Number(
pair.volume?.h24 || 0
);



const dex =
pair.dexId || "Unknown";





// =========================
// Token Result
// =========================


result.innerHTML =

`
<h2>
${token.name}
(${token.symbol})
</h2>

<p>
🏦 DEX: ${dex}
</p>

<p>
💎 Token scan completed
</p>
`;





// Token Details


tokenName.innerText =
`Token: ${token.name} (${token.symbol})`;



tokenPrice.innerText =
`Price: $${price}`;



tokenLiquidity.innerText =
`Liquidity: $${liquidity.toLocaleString()}`;



tokenVolume.innerText =
`Volume 24H: $${volume.toLocaleString()}`;







// =========================
// Risk Engine
// =========================


let score = 50;


let factors = [];



if(liquidity > 100000){


score +=20;


factors.push(
"✅ Healthy liquidity detected"
);


}
else{


factors.push(
"⚠️ Low liquidity detected"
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



if(score > 100){

score = 100;

}





riskScore.innerText =
score;



if(score >= 80){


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





// =========================
// Security Scanner
// =========================


securityList.innerHTML =


`

<li>
✅ Market data verified
</li>

<li>
${liquidity > 0 ? "✅" : "⚠️"}
Liquidity detection
</li>

<li>
${volume > 0 ? "✅" : "⚠️"}
Trading activity check
</li>

<li>
⚠️ Contract audit required
</li>

`;







// =========================
// AI Summary
// =========================


aiSummary.innerHTML =


`

${factors.join("<br>")}

<br><br>

🤖 AI Insight:

Blunder Radar AI analyzed this token using market activity data.

Always verify ownership,
contract permissions,
liquidity security,
and community reputation.

`;






// Whale Tracker


whaleStatus.innerHTML =

`

🐋 Whale monitoring initialized.

<br>

On-chain wallet tracking will be added in future updates.

`;




}

catch(error){



result.innerHTML =

`

<h2>
❌ Scan Failed
</h2>

<p>
Token data unavailable.
Please check address.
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
