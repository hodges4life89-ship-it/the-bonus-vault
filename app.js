const seed=[
{name:"Stake.us",url:"https://stake.us/?c=qKi3RVsQ",code:"qKi3RVsQ",note:"Visit the operator's site for current promotion details."},
{name:"Spinquest",url:"https://spinquest.com/?u=3DWRAF8",code:"3DWRAF8",note:"Visit the operator's site for current promotion details."},
{name:"Pulsz",url:"https://www.pulsz.com/?invited_by=jm2kqt",code:"jm2kqt",note:"Visit the operator's site for current promotion details."},
{name:"Acebet",url:"https://acebet.cc/welcome/r/thebonusvault",code:"",note:"Visit the operator's site for current promotion details."},
{name:"Crown Coins Casino",url:"https://crowncoinscasino.com/?utm_campaign=a6a046b6-8be1-401d-80e6-7004bebeef1f&utm_source=friends",code:"",note:"Visit the operator's site for current promotion details."},
{name:"Shuffle.us",url:"https://shuffle.us?r=kiRdE1mQVW",code:"kiRdE1mQVW",note:"Visit the operator's site for current promotion details."}
];
const cfg=window.BV_CONFIG||{}, configured=cfg.SUPABASE_URL?.startsWith("https://")&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.includes("YOUR_");
const sb=configured?window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
let offers=[...seed],session=null;
const $=id=>document.getElementById(id);
function safeUrl(s){try{let u=new URL(s);return ["https:","http:"].includes(u.protocol)?u.href:null}catch{return null}}
function render(){
 $("offerCount").textContent=String(offers.length).padStart(2,"0")+" OFFERS";
 $("offerGrid").innerHTML=offers.map(o=>{const u=safeUrl(o.url);return `<article class="offer"><div class="offer-top"><div class="monogram">${esc(o.name.split(/\s/).map(x=>x[0]).slice(0,2).join("").toUpperCase())}</div><span class="offer-tag">REFERRAL OFFER</span></div><h3>${esc(o.name)}</h3><p>${esc(o.note||"Check the operator's website for current details.")}</p><div class="offer-bottom">${o.code?`<span class="code">CODE: ${esc(o.code)}</span>`:"<span></span>"}${u?`<a class="offer-link" href="${u}" target="_blank" rel="noopener noreferrer sponsored" data-id="${esc(o.id||o.name)}">VISIT SITE ↗</a>`:""}</div></article>`}).join("");
 document.querySelectorAll(".offer-link").forEach(a=>a.addEventListener("click",()=>track(a.dataset.id)));
}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2400)}
async function track(id){if(sb)await sb.from("referral_clicks").insert({casino_id:typeof id==="number"?id:null,casino_label:String(id)});}
async function load(){
 if(sb){const {data,error}=await sb.from("casinos").select("*").eq("active",true).order("sort_order").order("name");if(!error&&data)offers=data;else console.warn(error)}
 render();
}
function modal(show){$("adminModal").hidden=!show}
$("adminOpen").onclick=()=>{modal(true);refreshAuth()};
$("adminClose").onclick=()=>modal(false);
$("adminModal").addEventListener("click",e=>{if(e.target===$("adminModal"))modal(false)});
async function refreshAuth(){
 if(!sb){$("loginPanel").hidden=false;$("dashboard").hidden=true;$("loginMsg").textContent="Connect a Supabase project in config.js to enable live admin and database features.";return}
 const {data}=await sb.auth.getSession();session=data.session;
 $("loginPanel").hidden=!!session;$("dashboard").hidden=!session;
 if(session)loadAdmin();
}
$("loginBtn").onclick=async()=>{const {error}=await sb.auth.signInWithPassword({email:$("email").value,password:$("password").value});$("loginMsg").textContent=error?error.message:"Signed in.";if(!error)refreshAuth()};
$("logoutBtn").onclick=async()=>{await sb.auth.signOut();refreshAuth()};
async function loadAdmin(){
 const {data,error}=await sb.from("casinos").select("*").order("sort_order").order("name");
 $("adminMsg").textContent=error?error.message:"";
 $("adminList").innerHTML=(data||[]).map(o=>`<div class="admin-row"><div><b>${esc(o.name)}</b><small>${esc(o.url)}</small></div><div><button data-edit="${o.id}">Edit</button><button data-delete="${o.id}">Delete</button></div></div>`).join("");
 $("adminList").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editOffer(data.find(x=>x.id==b.dataset.edit)));
 $("adminList").querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteOffer(b.dataset.delete));
}
function editOffer(o){$("editId").value=o.id;$("casinoName").value=o.name;$("casinoUrl").value=o.url;$("casinoCode").value=o.code||"";$("casinoNote").value=o.note||"";$("saveBtn").textContent="Save changes";$("cancelEdit").hidden=false}
$("cancelEdit").onclick=clearForm;
function clearForm(){$("editId").value="";["casinoName","casinoUrl","casinoCode","casinoNote"].forEach(id=>$(id).value="");$("saveBtn").textContent="Add offer";$("cancelEdit").hidden=true}
$("saveBtn").onclick=async()=>{
 const name=$("casinoName").value.trim(),url=safeUrl($("casinoUrl").value.trim());
 if(!name||!url){$("adminMsg").textContent="Enter a name and a valid http(s) referral URL.";return}
 const payload={name,url,code:$("casinoCode").value.trim(),note:$("casinoNote").value.trim(),active:true};
 const id=$("editId").value;const result=id?await sb.from("casinos").update(payload).eq("id",id):await sb.from("casinos").insert(payload);
 $("adminMsg").textContent=result.error?result.error.message:"Saved successfully.";if(!result.error){clearForm();await loadAdmin();await load()}
};
async function deleteOffer(id){if(!confirm("Delete this referral listing?"))return;const {error}=await sb.from("casinos").delete().eq("id",id);$("adminMsg").textContent=error?error.message:"Listing deleted.";if(!error){await loadAdmin();await load()}}
if(sb)sb.auth.onAuthStateChange(()=>refreshAuth());
$("year").textContent=new Date().getFullYear();load();
