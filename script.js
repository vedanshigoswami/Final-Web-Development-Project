/* ChaMaska website: behaviour. Plain JavaScript, no backend. */

/* ---- Contact settings. Add the cafe's phone number here (digits with country code, e.g. "91XXXXXXXXXX").
   While it is empty, call and WhatsApp buttons stay hidden. ---- */
const PHONE = "";
const INSTAGRAM = "chamaska";

/* ---- Menu data: [name, price in rupees, description, photo file (optional)] ---- */
const MENU = [
 {id:"wraps",label:"Wraps and Quesadillas",icon:"wraps",items:[
  ["Shawarma Wrap",210,"A veggie take on the best-selling Lebanese dish."],
  ["Quesadilla Burrito With Kidney Beans",232,"Crisp celery, iceberg lettuce and gherkins with flavoured mayo."],
  ["Ratatouille Quesadilla",236,"As authentic as you saw in the movie."],
  ["Soya Tikka Wrap",213,"Slow-cooked soya in Indian spices."],
  ["Falafel Wrap",224,"Falafel, hummus and tahini in a new avatar.","falafel-wrap"]]},
 {id:"chaat",label:"Chaat and Street Snacks",icon:"chaat",items:[
  ["Paani Poori",86,"Eight pieces served with three different waters."],
  ["Nukkad Samosa",98,"Two in number, better than the corner-stall kind."],
  ["Canteen Bun Samosa",125,"Apna school wala favourite."],
  ["Indori Bhel",155,"Crispy, tangy street snack with the flavours of Indore."],
  ["Classic Dahi Vada",167,"An evergreen favourite."],
  ["Ambiya Dahi Vadi",178,""],
  ["Dilli Bedmi Poori",213,""],
  ["Palak Patta Chaat",247,"Crispy golden palak leaves topped with curd and chutneys.","palak-patta-chaat"],
  ["Raj Kachori",259,"A big, crispy kachori with tasty fillings.","raj-kachori"],
  ["Dahi Ke Sholay",259,"Crispy bread rolls filled with a curd mix.","dahi-ke-sholay"]]},
 {id:"kebabs",label:"Kebabs and Tikkas",icon:"kebabs",items:[
  ["Gilafi Seekh",305,""],["Malai Seekh",316,""],
  ["Malai Broccoli",316,"Soft, creamy broccoli with a green chutney.","malai-broccoli"],
  ["Galauti Kebab",414,""],["Stuffed Mushroom Duplex",420,""]]},
 {id:"fries",label:"Fries and Nachos",icon:"fries",items:[
  ["Salted Fries",178,"Crispy, golden classic salted fries.","salted-fries"],
  ["Lemon Pepper Fries",201,"Tossed with zesty lemon and a hint of pepper.","lemon-pepper-fries"],
  ["Chilli Garlic Fries",201,"Crispy fries in a bold garlic mix.","chilli-garlic-fries"],
  ["Peri Peri Fries",212,"Crispy and bold, with peri peri spice.","peri-peri-fries"],
  ["Cheese Fondue Fries",253,""],
  ["Nachos",282,"Loads of cheesy sauce served with salsa.","nachos"]]},
 {id:"momos",label:"Momos",icon:"momos",items:[
  ["Veg Steam Momos",201,"Soft, flavourful veg-filled momos.","veg-steam-momos"],
  ["Veg Tandoori Momos",229,"Mildly smoky with a tandoori twist.","veg-tandoori-momos"],
  ["Jhol Momos",328,"Soft, juicy dumplings in a flavourful gravy."]]},
 {id:"curries",label:"Curries and Gravies",icon:"curries",items:[
  ["Gobhi Manchurian Gravy",305,"Soft cauliflower in a thick, tasty gravy."],
  ["Chholey",339,""],
  ["Soya Tikka Masala",345,"A hearty soya-based gravy in rich masala.","soya-tikka-masala"],
  ["Dal Makhanwala",385,"Creamy, buttery masoor dal gravy."],
  ["Dum Aloo Kashmiri",396,"Kashmiri-style aloo gravy.","dum-aloo-kashmiri"],
  ["Paneer Tikka Masala",420,"A classic paneer gravy with soft chunks of paneer.","paneer-tikka-masala"],
  ["Paneer Butter Masala",443,"A buttery, creamy paneer curry.","paneer-butter-masala"]]},
 {id:"rice",label:"Thali, Rice and Biryani",icon:"rice",items:[
  ["Rajma With Rice",249,"Fragrant rice with rajma, whole spices and herbs.","rajma-rice"],
  ["Dal Tadka With Rice",249,"Dal tadka with steamed rice.","dal-tadka-rice"],
  ["Basmati Rice",247,"Simple, satisfying fine-quality basmati.","basmati-rice"],
  ["Jeera Rice",265,"Simple, tasty rice cooked with jeera.","jeera-rice"],
  ["Dum Biryani",397,"Served with onion raita.","dum-biryani"]]},
 {id:"mains",label:"Mains",icon:"mains",items:[["Risotto Al Forno",362,""]]}
];
const GALLERY = [
  ["courtyard","Courtyard and fountain, from above","big"],
  ["hall","The dining hall in the evening","tall"],
  ["entrance","Iron arches at the entrance","tall"],
  ["sign","The kulhad wall sign","wide"],
  ["seating","Seating along the carved wall","wide"]
];
const FAQ = [
  ["Where is ChaMaska?","64/397, behind Heera Crystal Inn, Maghora, Dampier Nagar, Mathura, Uttar Pradesh 281001, close to Shri Krishna Janmasthan."],
  ["What time does it close?","The cafe is listed as closing at 11:30 PM. Hours can change on holidays, so check Google before a special trip."],
  ["Can I dine in, take away or order delivery?","Yes. Dine-in, takeaway and delivery are all listed for the cafe."],
  ["What does a meal cost?","Google lists a typical spend of ₹400 to ₹1,200. Dish prices are on the menu above."],
  ["What kind of food is served?","Street-style fusion bites, chaat, kebabs, momos, wraps, curries, biryani and continental plates such as risotto. Google also mentions pasta, teas and coffees."],
  ["How do I ask about a table or a celebration?","Use the Plan a Visit form to prepare a message, then send it to the cafe on Instagram" + (PHONE ? " or WhatsApp." : ".")]
];

const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* Phone-dependent buttons */
if (PHONE) {
  $("phone-link").textContent = "+" + PHONE.replace(/^(\d{2})(\d+)/, "$1 $2"); $("phone-link").href = "tel:+" + PHONE; $("call-btn").href = "tel:+" + PHONE;
} else document.querySelectorAll("[data-needs-phone]").forEach(e => e.hidden = true);

/* Menu: category buttons + dish cards */
function showCategory(id){
  const cat = MENU.find(c => c.id === id);
  document.querySelectorAll("#menu-tabs .tab").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id));
  $("menu-grid").innerHTML = cat.items.map(([n,p,d,img]) =>
    `<div class="col-md-6"><div class="dish"><img loading="lazy" width="84" height="84" alt="${img ? esc(n) : ""}" src="assets/images/${img ? "food/" + img + ".jpg" : "icons/" + cat.icon + ".svg"}"><div><h3>${esc(n)}</h3>${d ? `<p>${esc(d)}</p>` : ""}</div><span class="price">₹${p}</span></div></div>`).join("");
}
$("menu-tabs").innerHTML = MENU.map(c => `<button type="button" class="tab" data-id="${c.id}" aria-pressed="false">${c.label}</button>`).join("");
$("menu-tabs").addEventListener("click", e => { const b = e.target.closest(".tab"); if (b) showCategory(b.dataset.id); });
showCategory(MENU[0].id);

/* Gallery + lightbox */
$("gallery-grid").innerHTML = GALLERY.map(([f,c,cls]) =>
  `<button type="button" class="tile ${cls}" data-cap="${c}"><img loading="lazy" src="assets/images/photos/${f}.jpg" alt="${c}"><span class="cap">${c}</span></button>`).join("");
const lb = $("lightbox"); let lastBtn;
$("gallery-grid").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; lastBtn = b;
  const im = b.querySelector("img"); $("lb-img").src = im.src; $("lb-img").alt = im.alt; $("lb-cap").textContent = b.dataset.cap;
  lb.hidden = false; $("lb-close").focus();
});
function closeLb(){ lb.hidden = true; if (lastBtn) lastBtn.focus(); }
$("lb-close").onclick = closeLb;
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

/* FAQ accordion (Bootstrap collapse) */
$("faqs").innerHTML = FAQ.map(([q,a],i) =>
  `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button${i ? " collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#f${i}" aria-expanded="${i ? "false" : "true"}" aria-controls="f${i}">${q}</button></h3><div id="f${i}" class="accordion-collapse collapse${i ? "" : " show"}" data-bs-parent="#faqs"><div class="accordion-body">${a}</div></div></div>`).join("");

if (window.lucide) lucide.createIcons();

/* Mobile menu closes after choosing a link */
document.querySelectorAll("#menu-nav a").forEach(a => a.addEventListener("click", () => {
  const m = $("menu-nav"); if (m.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(m).hide();
}));
/* Highlight the section being read */
const links = [...document.querySelectorAll(".site-nav .nav-link")];
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
}), {rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));

/* Enquiry form: validates, then builds a message to copy or send. Nothing is stored or transmitted. */
const form = $("enquiry-form"), box = $("confirm");
const rules = {
  name: v => v.trim().length >= 2 || "Enter your name (at least 2 characters).",
  contact: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || /^(\+91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,"")) || "Enter a valid email or a 10-digit Indian mobile number.",
  type: v => v !== "" || "Choose an enquiry type.",
  message: v => v.trim().length >= 10 || "Write at least 10 characters."
};
function check(id){
  const el = $(id), r = rules[id](el.value);
  $(id + "-err").textContent = r === true ? "" : r;
  el.classList.toggle("is-bad", r !== true); el.setAttribute("aria-invalid", r !== true);
  return r === true;
}
Object.keys(rules).forEach(id => $(id).addEventListener("blur", () => check(id)));
let lastMsg = "";
form.addEventListener("submit", e => {
  e.preventDefault();
  const bad = Object.keys(rules).filter(id => !check(id));
  if (bad.length) return $(bad[0]).focus();
  const v = id => $(id).value.trim();
  lastMsg = `Hello ChaMaska, I am ${v("name")}. Enquiry: ${v("type")}.\n${v("message")}\nContact: ${v("contact")}`;
  $("msg-preview").textContent = lastMsg;
  if (PHONE) $("wa-link").href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(lastMsg);
  form.hidden = true; box.hidden = false; box.focus();
});
$("copy-btn").onclick = async () => {
  try { await navigator.clipboard.writeText(lastMsg); $("copied").textContent = "Copied. Paste it into your message to the cafe."; }
  catch { $("copied").textContent = "Select the text above and copy it."; }
};
$("reset-form").onclick = () => { form.reset(); form.hidden = false; box.hidden = true; $("copied").textContent = ""; $("name").focus(); };
