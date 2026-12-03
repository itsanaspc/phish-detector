// === Phish Detector Main Script ===
function extractDomain(url){
  try{return new URL(url).hostname.replace("www.","");}
  catch{return "Invalid URL";}
}

function analyzeURL(url){
  const badWords=["verify","update","bank","password","confirm","secure","login"];
  const riskyTLDs=[".ru",".cn",".tk",".ml"];
  const safe=["google.com","chatgpt.com","github.com","youtube.com"];
  if(safe.some(s=>url.includes(s)))return{phish:false,count:0};
  let phish=url.startsWith("http://")||url.includes("@")||url.length>120;
  let count=badWords.filter(w=>url.includes(w)).length;
  if(count>0)phish=true;
  if(riskyTLDs.some(t=>url.endsWith(t)))phish=true;
  return{phish,count};
}

function showTip(){
  const tips=[
    "Check for HTTPS before logging in.",
    "Avoid links from unknown emails.",
    "Watch for misspelled URLs.",
    "Don’t share passwords on public Wi-Fi."
  ];
  document.getElementById("tips").textContent="💡 "+tips[Math.floor(Math.random()*tips.length)];
}

function applyTheme(dark){
  document.body.classList.toggle("dark",dark);
  document.getElementById("themeToggle").checked=dark;
  chrome.storage.local.set({darkMode:dark});
}

async function loadWhois(domain){
  const el=id=>document.getElementById(id);
  ["created","expires","registrar","age"].forEach(i=>el(i).textContent="Loading...");
  try{
    const key="YOUR API KEY HERE";
    const r=await fetch(`https://api.api-ninjas.com/v1/whois?domain=${domain}`,{headers:{'X-Api-Key':key}});
    const d=await r.json(),fmt=t=>t?new Date((Array.isArray(t)?t[0]:t)*1000).toISOString().split("T")[0]:"Unknown";
    el("created").textContent=fmt(d.creation_date);
    el("expires").textContent=fmt(d.expiration_date);
    el("registrar").textContent=d.registrar||"Unknown";
    if(d.creation_date){
      const days=Math.floor((Date.now()-(Array.isArray(d.creation_date)?d.creation_date[0]:d.creation_date)*1000)/(86400000));
      el("age").textContent=days+" days old"+(days<30?" ⚠️ New domain":"");
    }else el("age").textContent="Unknown";
  }catch{["created","expires","registrar","age"].forEach(i=>el(i).textContent="Unavailable");}
}

chrome.storage.local.get({darkMode:false},d=>applyTheme(d.darkMode));

document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.getElementById("themeToggle");
  toggle.addEventListener("change",e=>applyTheme(e.target.checked));

  chrome.tabs.query({active:true,currentWindow:true},tabs=>{
    const url=tabs[0].url,domain=extractDomain(url);
    const {phish,count}=analyzeURL(url);
    document.getElementById("domain").textContent=domain;
    document.getElementById("protocol").textContent=url.split(":")[0];
    document.getElementById("wordCount").textContent=count;
    const status=document.getElementById("status");
    status.textContent=phish?"⚠️ Possible Phishing Site!":"✅ Safe Site";
    status.classList.add(phish?"unsafe":"safe");
    showTip(); loadWhois(domain);
  });
});
