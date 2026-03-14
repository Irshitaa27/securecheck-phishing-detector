let scanCounter = 0;
function detectPhishing(text){

let risk = 0;

const suspiciousWords = [
"verify",
"verify now",
"login",
"urgent",
"password",
"bank",
"click here",
"account suspended",
"service interruption",
"update your account",
"confirm identity"
];

const phishingPhrases = [
"update your account",
"verify your account",
"confirm your identity",
"account suspended",
"service interruption",
"unusual activity detected",
"click the link below",
"login immediately",
"reset your password",
"payment failed"
];

phishingPhrases.forEach(phrase=>{
if(text.toLowerCase().includes(phrase)){
risk += 25;
}
});

let keywordHits = 0;

suspiciousWords.forEach(word => {
if(text.toLowerCase().includes(word)){
keywordHits++;
}
});
risk += Math.min(keywordHits * 8, 40);
const suspiciousDomains = [
".xyz",
".ru",
".tk",
".top",
".gq"
];

suspiciousDomains.forEach(domain=>{
if(text.includes(domain)){
risk += 25;
}
});

const brands = [
"paypal",
"amazon",
"google",
"apple",
"netflix",
"bank"
];

brands.forEach(brand=>{
if(text.toLowerCase().includes(brand)){
risk += 10;
}
});

if((text.match(/-/g) || []).length >= 2){
risk += 8;
}
if(text.split(".").length > 4){
risk += 10;
}
if(text.length > 40){
risk += 10;
}
if(text.includes("http://")){
risk += 20;
}
const shorteners = [
"bit.ly",
"tinyurl.com",
"t.co",
"goo.gl"
];

shorteners.forEach(link=>{
if(text.includes(link)){
risk += 40;
}
});
/* FAKE DOMAIN DETECTION */

if(text.includes("g00gle") || text.includes("paypa1") || text.includes("faceb00k")){
risk += 60;
}
if(text.match(/[0-9]/) && text.match(/[a-zA-Z]/)){
risk += 20;
}
return Math.min(risk,100);

}
//console.log("Scan button clicked");

async function checkPhishing() {
console.log("Scan button clicked");
  
  let button = document.querySelector(".scan-btn");
  button.disabled = true;
  button.innerText = "Analyzing...";
// Increase scan counter
  scanCounter++;
  document.getElementById("scanCount").innerText =
    "Total scans: " + scanCounter;

  const text = document.getElementById("inputText").value.trim();
  window.lastScanInput = text;
  const resultDiv = document.getElementById("result");

  if (!text) {
    resultDiv.innerText = "⚠️ Please enter input";
    return;
  }

  // Show loading animation
  
   document.getElementById("loading").style.display="block";

setTimeout(()=>{
document.getElementById("loading").style.display="none";
},1500);


  try {
    let risk = detectPhishing(text);

resultDiv.innerText = risk > 60
  ? "⚠️ Suspicious link detected"
  : "✔️ Link appears safe";
    // Hide loading
document.getElementById("loading").style.display = "none";

// Risk score calculation
    //let risk = detectPhishing(text);
    document.getElementById("riskFill").style.width = risk + "%";
    document.getElementById("riskText").innerText =
      "Risk Score: " + risk + "%";

      let bar = document.getElementById("riskFill");

if(risk < 30)
bar.style.background = "#22c55e";

else if(risk < 70)
bar.style.background = "#facc15";

else
bar.style.background = "#ef4444";

let indicators = [];

if(text.includes("http://"))
indicators.push("⚠ Non-secure HTTP connection");

if(text.includes(".xyz") || text.includes(".ru") || text.includes(".tk") || text.includes(".top") || text.includes(".gq"))
indicators.push("⚠ Suspicious domain extension");

if(text.toLowerCase().includes("login"))
indicators.push("⚠ Login request detected");

if(text.toLowerCase().includes("verify"))
indicators.push("⚠ Account verification request");

if(text.toLowerCase().includes("password"))
indicators.push("⚠ Password request detected");

if(text.toLowerCase().includes("bank"))
indicators.push("⚠ Financial keyword detected");

if(text.toLowerCase().includes("update"))
indicators.push("⚠ Account update request");

if(text.toLowerCase().includes("account"))
indicators.push("⚠ Account related message");

if(text.toLowerCase().includes("service interruption"))
indicators.push("⚠ Service interruption warning");

if(text.toLowerCase().includes("suspended"))
indicators.push("⚠ Account suspension threat");
if(text.includes("bit.ly") || text.includes("tinyurl") || text.includes("t.co"))
indicators.push("⚠ Shortened link detected");

if(text.includes("g00gle") || text.includes("paypa1") || text.includes("faceb00k"))
indicators.push("⚠ Fake domain imitation detected");

if(indicators.length === 0){
document.getElementById("analysis").innerHTML =
"<h4>Security Analysis</h4> ✔ No suspicious indicators found.";
}
else{
document.getElementById("analysis").innerHTML =
"<h4>Key Indicators Found:</h4>" + indicators.join("<br>");
}

let history = JSON.parse(localStorage.getItem("scanHistory")) || [];

history.push({
text: text,
risk: risk,
date: new Date().toLocaleDateString()
});

localStorage.setItem("scanHistory", JSON.stringify(history));
button.disabled = false;
button.innerText = "Scan Now";

if(indicators.length === 0){
document.getElementById("analysis").innerHTML =
"<h4>Security Analysis</h4> No suspicious indicators found.";
}
else{
document.getElementById("analysis").innerHTML =
"<h4>Key Indicators Found:</h4>" + indicators.join("<br>");
}
    // Change risk bar color
   if(risk > 70)
resultDiv.innerText = "⚠ High phishing risk detected";

else if(risk > 40)
resultDiv.innerText = "⚠ Suspicious link";

else
resultDiv.innerText = "✔ Safe link";

  } catch (error) {

  document.getElementById("loading").style.display = "none";

  resultDiv.innerText = "⚠️ Unable to analyze input.";

  button.disabled = false;
  button.innerText = "Scan Now";

}

}
function downloadReport(){

let text = window.lastScanInput || "No input recorded";
let risk = document.getElementById("riskText").innerText;

let report =
"SecureCheck Scan Report\n\n" +
"Input: " + text + "\n" +
risk + "\n" +
"Date: " + new Date().toLocaleString();

let blob = new Blob([report], {type:"text/plain"});
let link = document.createElement("a");

link.href = URL.createObjectURL(blob);
link.download = "scan_report.txt";

link.click();

}