/* =========================================================
   เชียงใหม่กาแฟอร่อย — script.js
   ---------------------------------------------------------
   👉 แก้ไขเมนู/ราคาได้ที่ตัวแปร MENU ด้านล่าง
      ราคาทั้งหมดตอนนี้เป็น "ราคาตัวอย่าง" กรุณาเปลี่ยนเป็นราคาจริงของร้าน
      tags: "hot" = ร้อน, "iced" = เย็น, "signature" = เมนูซิกเนเจอร์
   ========================================================= */
const MENU = [
  { name: "เอสเพรสโซ่", en: "Espresso", price: 50, tags: ["hot"],
    desc: "ช็อตเข้มข้นจากเมล็ดคั่วกลาง หอมช็อกโกแลตและคาราเมล",
    img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80" },
  { name: "อเมริกาโน่", en: "Americano", price: 55, tags: ["hot", "iced"],
    desc: "กาแฟดำรสนุ่ม ดื่มง่าย สดชื่นทั้งร้อนและเย็น",
    img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80" },
  { name: "คาปูชิโน่", en: "Cappuccino", price: 65, tags: ["hot"],
    desc: "เอสเพรสโซ่กับนมสตีมและฟองนมนุ่มฟู",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80" },
  { name: "ลาเต้", en: "Caffè Latte", price: 65, tags: ["hot", "iced"], badge: "ขายดี",
    desc: "กาแฟนมรสกลมกล่อม ละมุนลิ้น แก้วยอดฮิตของร้าน",
    img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=600&q=80" },
  { name: "มอคค่า", en: "Mocha", price: 70, tags: ["hot", "iced"],
    desc: "กาแฟผสมช็อกโกแลตเข้มข้น หวานมันกำลังดี",
    img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80" },
  { name: "คาราเมลมัคคิอาโต้", en: "Caramel Macchiato", price: 75, tags: ["iced"],
    desc: "นมสด เอสเพรสโซ่ และซอสคาราเมลหอมหวาน",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
  { name: "กาแฟดอยเชียงใหม่ ดริป", en: "Chiang Mai Drip", price: 80, tags: ["hot", "signature"], badge: "ซิกเนเจอร์",
    desc: "ดริปมือจากเมล็ดดอยภาคเหนือ กลิ่นผลไม้ หอมสดชื่น",
    img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80" },
  { name: "กาแฟส้ม", en: "Orange Espresso", price: 75, tags: ["iced", "signature"], badge: "ซิกเนเจอร์",
    desc: "น้ำส้มคั้นสดกับช็อตเอสเพรสโซ่ สดชื่นสุด ๆ",
    img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80" },
];

/* ---------- สร้างการ์ดเมนู ---------- */
const FALLBACK_IMG = "images/fallback.svg";
const grid = document.getElementById("menuGrid");
grid.innerHTML = MENU.map(item => `
  <article class="card reveal" data-tags="${item.tags.join(" ")}">
    <div class="card__img">
      <img src="${item.img}" alt="${item.name}" loading="lazy">
      ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
    </div>
    <div class="card__body">
      <div class="card__top">
        <h3>${item.name}</h3>
        <span class="price">฿${item.price}</span>
      </div>
      <p class="card__en">${item.en}</p>
      <p class="card__desc">${item.desc}</p>
    </div>
  </article>`).join("");

/* ---------- ถ้ารูปโหลดไม่ได้ ใช้รูปสำรองในเครื่อง ---------- */
const useFallback = img => { if (!img.src.endsWith(FALLBACK_IMG)) img.src = FALLBACK_IMG; };
document.querySelectorAll("img").forEach(img => {
  if (img.complete && img.naturalWidth === 0 && img.src) useFallback(img);
  img.addEventListener("error", () => useFallback(img), { once: true });
});

/* ---------- ตัวกรองเมนู ---------- */
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelector(".chip.active").classList.remove("active");
    chip.classList.add("active");
    const f = chip.dataset.filter;
    document.querySelectorAll(".card").forEach(card => {
      card.classList.toggle("hide", f !== "all" && !card.dataset.tags.includes(f));
    });
  });
});

/* ---------- เมนูมือถือ ---------- */
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open");
  toggle.classList.remove("open");
  toggle.setAttribute("aria-expanded", false);
}));

/* ---------- Nav เปลี่ยนสีเมื่อเลื่อน + ปุ่มกลับด้านบน ---------- */
const nav = document.getElementById("nav");
const toTop = document.getElementById("toTop");
const onScroll = () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 600);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Animation ค่อย ๆ ปรากฏ ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- ปีปัจจุบันใน footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
