const sample = [
 ["How to learn something new every day","Anurag Learning","12K views • 2 days ago","🎓"],
 ["Beautiful music for a peaceful evening","Music World","8.4K views • 1 day ago","♫"],
 ["Top gaming moments this week","Game Zone","21K views • 3 days ago","🎮"],
 ["Amazing places to explore","Travel Diary","5.2K views • 4 days ago","🌍"],
 ["Simple science explained","Study Point","3.1K views • 5 days ago","🔬"],
 ["Today's important headlines","Daily Update","17K views • 6 hours ago","📰"]
];
const grid=document.getElementById("videoGrid");
function render(items=sample){grid.innerHTML=items.map((v,i)=>`<article class="video"><div class="thumb">${v[3]}<span>▶</span></div><div class="meta"><div class="channel">${v[1][0]}</div><div><h3>${v[0]}</h3><p>${v[1]}<br>${v[2]}</p></div></div></article>`).join("")}
render();
const toast=(s)=>{let t=document.getElementById("toast");t.textContent=s;t.style.display="block";setTimeout(()=>t.style.display="none",2300)};
function view(v){document.getElementById("homeView").classList.toggle("hidden",v!=="Home"&&v!=="Subscriptions");document.getElementById("shortsView").classList.toggle("hidden",v!=="Shorts");document.getElementById("youView").classList.toggle("hidden",v!=="You");document.getElementById("heading").textContent=v==="Subscriptions"?"Subscriptions":"Recommended videos";document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===v));if(v==="Subscriptions")toast("Subscribe feature will be enabled with accounts");}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>view(b.dataset.view)));
document.getElementById("shortsGrid").innerHTML=Array.from({length:6},(_,i)=>`<div class="short">▶<br>Short video ${i+1}</div>`).join("");
function pick(){document.getElementById("fileInput").click()}
document.getElementById("uploadBtn").onclick=pick;document.getElementById("profileUpload").onclick=pick;document.getElementById("mobileUpload").onclick=pick;
document.getElementById("fileInput").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f);const card=document.createElement("article");card.className="video";card.innerHTML=`<video controls style="width:100%;aspect-ratio:16/9;border-radius:12px;background:#111"></video><div class="meta"><div class="channel">A</div><div><h3></h3><p>Your device • Preview only</p></div></div>`;card.querySelector("video").src=url;card.querySelector("h3").textContent=f.name;grid.prepend(card);view("Home");toast("Video preview added. Permanent upload needs server storage.");e.target.value=""});
function search(){let q=document.getElementById("search").value.toLowerCase();render(sample.filter(v=>v.join(" ").toLowerCase().includes(q)));view("Home")}
document.getElementById("searchBtn").onclick=search;document.getElementById("search").addEventListener("keydown",e=>{if(e.key==="Enter")search()});
document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");if(b.textContent==="All")render();else render(sample.filter(v=>v.join(" ").toLowerCase().includes(b.textContent.toLowerCase())));});
