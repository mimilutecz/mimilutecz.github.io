(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const EMAIL = "mimilute.cz@gmail.com";

  // Menu na mobilu
  const menu = $("#menu"), tl = $(".menu-tlacitko");
  const prepni = o => { menu.classList.toggle("otevrene", o); tl.setAttribute("aria-expanded", o); tl.textContent = o ? "Zavřít" : "Menu"; };
  tl.addEventListener("click", () => prepni(tl.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", e => { if (e.target.closest("a")) prepni(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("otevrene")) { prepni(false); tl.focus(); } });

  // Zvýraznění části, ve které člověk právě je
  const cile = [...menu.querySelectorAll("a")].map(a => [a, $(a.getAttribute("href"))]);
  let ceka = false;
  const oznac = () => {
    ceka = false;
    const y = innerHeight * .35;
    let tady = null;
    for (const [a, s] of cile) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) tady = a; }
    for (const [a] of cile) a === tady ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  };
  addEventListener("scroll", () => { if (!ceka) { ceka = true; requestAnimationFrame(oznac); } }, { passive: true });

  // Volby v poptávce
  const BARVY = { "pudrová": "#dcaea1", "šalvějová": "#8fa886", "písková": "#cbb594", "modrá": "#a5c2d6", "lila": "#bda9d1", "žlutá": "#ead07f" };
  const ZVIRATA = ["medvídek", "zajíček", "sloník", "lištička", "ovečka", "myška", "jiné zvířátko"];
  const PATRA = { 1: "jedno", 2: "dvě", 3: "tři" };
  const SKUPINY = {
    co: [["dort", "Plenkový dort"], ["hračka", "Jen háčkovanou hračku"]],
    patra: Object.entries(PATRA),
    barva: [...Object.keys(BARVY).map(b => [b, b]), ["poradit", "poraďte mi"]],
    zvire: ZVIRATA.map(z => [z, z]),
  };
  const f = $("#poptavka");
  const volba = { co: "dort", patra: "3", barva: "šalvějová", zvire: "lištička" };
  for (const [jm, polozky] of Object.entries(SKUPINY)) {
    const box = $(`[data-skupina=${jm}]`);
    for (const [h, popis] of polozky) {
      const l = document.createElement("label"), i = document.createElement("input"), s = document.createElement("span");
      i.type = "radio"; i.name = jm; i.value = h; i.checked = volba[jm] === h;
      if (jm === "barva" && BARVY[h]) { const t = document.createElement("i"); t.style.background = BARVY[h]; s.append(t); }
      s.append(popis); l.append(i, s); box.append(l);
    }
  }

  // Kresba dortu
  const HRACKA = { "medvídek": "#b98d63", "zajíček": "#d9c4a5", "sloník": "#a4a8ab", "lištička": "#d9692c", "ovečka": "#c9a98a", "myška": "#a9a6aa", "jiné zvířátko": "#e3d6c4" };
  const tmavsi = (hex, k) => "#" + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
  // prize = zvolená barva; u ovečky barví vlnu, u ostatních celé zvířátko
  function zvire(jm, x, y, m, prize) {
    const b = prize && jm !== "ovečka" ? prize : HRACKA[jm], t = tmavsi(b, .78), sv = "#f6ece0";
    const vlnaBarva = prize || "#fbf6ee";
    const usi = {
      "medvídek": `<circle cx="-32" cy="-34" r="15" fill="${b}"/><circle cx="32" cy="-34" r="15" fill="${b}"/><circle cx="-32" cy="-34" r="7" fill="${t}"/><circle cx="32" cy="-34" r="7" fill="${t}"/>`,
      "zajíček": `<g fill="${b}"><ellipse cx="-17" cy="-68" rx="11" ry="34" transform="rotate(-9 -17 -68)"/><ellipse cx="17" cy="-68" rx="11" ry="34" transform="rotate(9 17 -68)"/></g><g fill="#e8cec6"><ellipse cx="-17" cy="-66" rx="5" ry="23" transform="rotate(-9 -17 -66)"/><ellipse cx="17" cy="-66" rx="5" ry="23" transform="rotate(9 17 -66)"/></g>`,
      "sloník": `<g fill="${b}"><ellipse cx="-50" cy="-4" rx="25" ry="31"/><ellipse cx="50" cy="-4" rx="25" ry="31"/></g><g fill="#e8cec6"><ellipse cx="-51" cy="-2" rx="15" ry="20"/><ellipse cx="51" cy="-2" rx="15" ry="20"/></g>`,
      "lištička": `<path d="M-42-20-38-62-8-38ZM42-20 38-62 8-38Z" fill="${b}"/><path d="M-37-46-38-62-26-52ZM37-46 38-62 26-52Z" fill="#3d3328"/>`,
      "ovečka": `<g fill="${vlnaBarva}">${[[-30, -28], [-12, -42], [12, -42], [30, -28], [0, -32], [-40, -12], [40, -12]].map(([a, c]) => `<circle cx="${a}" cy="${c}" r="15"/>`).join("")}</g><ellipse cx="-46" cy="8" rx="15" ry="8" fill="${t}" transform="rotate(-22 -46 8)"/><ellipse cx="46" cy="8" rx="15" ry="8" fill="${t}" transform="rotate(22 46 8)"/>`,
      "myška": `<circle cx="-38" cy="-32" r="22" fill="${b}"/><circle cx="38" cy="-32" r="22" fill="${b}"/><circle cx="-38" cy="-32" r="13" fill="#e8cec6"/><circle cx="38" cy="-32" r="13" fill="#e8cec6"/>`,
      "jiné zvířátko": "",
    }[jm];
    const hlava = `<circle r="42" fill="${b}"/><circle r="42" fill="url(#ocka)"/>`;
    const oci = `<circle cx="-15" cy="-4" r="4.5" fill="#2b241c"/><circle cx="15" cy="-4" r="4.5" fill="#2b241c"/>`;
    const cumak = jm === "sloník"
      ? `<path d="M0 6C0 24-2 36 10 42" fill="none" stroke="${t}" stroke-width="15" stroke-linecap="round"/>`
      : jm === "jiné zvířátko"
        ? `<text y="17" text-anchor="middle" font-size="48" font-family="Gilda,Georgia,serif" fill="#3d3328">?</text>`
        : `<ellipse cy="17" rx="17" ry="13" fill="${sv}"/><path d="M-5 11h10l-5 6zM0 17v6" fill="#3d3328" stroke="#3d3328" stroke-width="1.5" stroke-linejoin="round"/>`;
    const vlna = jm === "ovečka" ? `<g fill="${vlnaBarva}"><circle cx="-14" cy="-36" r="12"/><circle cx="4" cy="-38" r="13"/><circle cx="20" cy="-33" r="11"/></g>` : "";
    return `<g transform="translate(${x} ${y}) scale(${m})">${usi}${hlava}${vlna}${jm === "jiné zvířátko" ? "" : oci}${cumak}</g>`;
  }
  function kresli() {
    const barva = BARVY[volba.barva] || "#ded5c8", stuha = tmavsi(barva, .74);
    let s = `<defs><pattern id="ocka" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M1 1 4 5 7 1" fill="none" stroke="#000" stroke-opacity=".13" stroke-width="1.3"/></pattern><pattern id="muselin" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3h6M3 0v6" stroke="#fff" stroke-opacity=".2"/></pattern></defs>`;
    let popis;
    if (volba.co === "hračka") {
      s += `<circle cx="200" cy="245" r="190" fill="#fff" opacity=".5"/><ellipse cx="200" cy="412" rx="110" ry="12" fill="#3d3328" opacity=".12"/><g><circle cx="200" cy="348" r="52" fill="none" stroke="#c99f6c" stroke-width="17"/>${zvire(volba.zvire, 200, 222, 1.9, BARVY[volba.barva])}</g>`;
      popis = `Kresba háčkované hračky: ${volba.zvire}, barva ${volba.barva === "poradit" ? "podle domluvy" : volba.barva}`;
    } else {
      const n = +volba.patra, sirky = [290, 212, 146], vysky = [84, 74, 64];
      s += `<ellipse cx="200" cy="446" rx="178" ry="17" fill="#b98f60"/><ellipse cx="200" cy="440" rx="178" ry="17" fill="#d8b283"/>`;
      let y = 438;
      for (let i = 0; i < n; i++) {
        const w = sirky[i], h = vysky[i], r = w / 2, e = w * .055, x = 200 - r, horni = y - h;
        const latka = i % 2 ? "#fbf7f1" : barva, st = i % 2 ? barva : stuha, sy = y - h * .42;
        s += "<g>";
        for (const v of [latka, "url(#muselin)"]) s += `<path d="M${x} ${horni}v${h}a${r} ${e} 0 0 0 ${w} 0v${-h}z" fill="${v}"/>`;
        s += `<ellipse cx="200" cy="${horni}" rx="${r}" ry="${e}" fill="#fff"/><ellipse cx="200" cy="${horni}" rx="${r - 7}" ry="${e * .72}" fill="none" stroke="#d9dfd9" stroke-width="2.5" stroke-dasharray="9 4"/>`;
        s += `<path d="M${x} ${sy}a${r} ${e} 0 0 0 ${w} 0v13a${r} ${e} 0 0 1 ${-w} 0z" fill="${st}"/>`;
        const k = .62 + w / 620, by = sy + e + 7;
        s += `<g transform="translate(200 ${by}) scale(${k})" fill="${tmavsi(st, .93)}"><path d="M0 0-14 32-24 27-6-2ZM0 0 14 32 24 27 6-2Z"/><path d="M0 0C-14-20-40-20-38 0S-14 18 0 0ZM0 0C14-20 40-20 38 0S14 18 0 0Z" fill="${st}"/><circle r="6"/></g></g>`;
        y = horni;
      }
      s += zvire(volba.zvire, 200, y - 34, .92);
      popis = `Kresba plenkového dortu: počet pater ${n}, barva ${volba.barva === "poradit" ? "podle domluvy" : volba.barva}, ${volba.zvire}`;
    }
    const svg = $("#kresba");
    svg.setAttribute("viewBox", volba.co === "dort" ? "0 80 400 390" : "0 20 400 450");
    svg.innerHTML = s;
    svg.setAttribute("aria-label", popis);
  }

  // Text zprávy. Jakmile ho člověk upraví, volby ho už nepřepíšou.
  let inspirace = "", upraveno = false;
  const stav = $("#stav");
  function zprava() {
    const r = ["Dobrý den,", ""];
    if (volba.co === "dort") {
      r.push("mám zájem o plenkový dort.");
      if (inspirace) r.push(`Líbí se mi z katalogu: ${inspirace}`);
      r.push(`Počet pater: ${volba.patra}`);
    } else {
      r.push("mám zájem o háčkovanou hračku.");
      if (inspirace) r.push(`Z katalogu: ${inspirace}`);
    }
    r.push(`Barva: ${volba.barva === "poradit" ? "prosím o radu" : volba.barva}`);
    if (volba.co === "dort" || !inspirace) r.push(`Zvířátko: ${volba.zvire === "jiné zvířátko" ? "jiné, domluvíme se" : volba.zvire}`);
    if (f.termin.value) r.push(`Termín: ${f.termin.value.split("-").reverse().map(Number).join(". ")}`);
    if (f.rozpocet.value.trim()) r.push(`Rozpočet: ${f.rozpocet.value.trim()} Kč`);
    r.push("", "Děkuji a těším se na odpověď.");
    return r.join("\n");
  }
  function odkaz() {
    const predmet = volba.co === "dort" ? "Zájem o plenkový dort" : "Zájem o háčkovanou hračku";
    $("#poslat").href = `mailto:${EMAIL}?subject=${encodeURIComponent(predmet)}&body=${encodeURIComponent(f.zprava.value.replace(/\n/g, "\r\n"))}`;
  }
  function obnov() {
    $("[data-jen-dort]").hidden = volba.co !== "dort";
    kresli();
    if (!upraveno) f.zprava.value = zprava();
    odkaz();
  }
  f.addEventListener("submit", e => e.preventDefault());
  f.addEventListener("input", e => {
    stav.textContent = "";
    if (e.target.name === "zprava") { upraveno = e.target.value.trim() !== ""; odkaz(); return; }
    if (e.target.name in volba) {
      volba[e.target.name] = e.target.value;
      if (e.target.name === "co" || (e.target.name === "zvire" && volba.co === "hračka")) inspirace = "";
    }
    if (upraveno) stav.textContent = "Zprávu jste upravili ručně, změnu do ní prosím dopište. Když text smažete, napíšeme ho znovu.";
    obnov();
  });
  f.zprava.addEventListener("blur", () => { if (!f.zprava.value.trim()) { upraveno = false; obnov(); } });
  $("#kopirovat").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(f.zprava.value); stav.textContent = "Zpráva je zkopírovaná. Vložte ji do e-mailu nebo na Instagram."; }
    catch { f.zprava.focus(); f.zprava.select(); stav.textContent = "Text je označený, zkopírujte ho klávesami Ctrl+C."; }
  });

  // Tlačítka v katalogu předvyplní poptávku
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-chci]");
    if (!b) return;
    const d = b.dataset;
    inspirace = d.chci; upraveno = false;
    volba.co = d.co;
    if (d.co === "dort") Object.assign(volba, { patra: d.patra, barva: d.barva, zvire: d.zvire });
    else Object.assign(volba, { barva: "poradit", zvire: ZVIRATA.find(z => d.chci.toLowerCase().startsWith(z)) || "jiné zvířátko" });
    for (const jm in volba) f[jm].value = volba[jm];
    obnov();
    stav.textContent = "";
    $("#sestavit").scrollIntoView();
    $("input[name=co]:checked", f).focus({ preventScroll: true });
  });
  f.hidden = false;
  obnov();
})();

// Pohyb: zvětšení fotky, příze mezi kroky, klubíčka a stavění dortu
(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const koren = document.documentElement;
  const klid = matchMedia("(prefers-reduced-motion:reduce)");
  const hybe = () => koren.classList.contains("pohyb");
  const nastav = () => koren.classList.toggle("pohyb", !klid.matches);
  nastav(); klid.addEventListener("change", nastav);
  const DORAZ = "cubic-bezier(.2,.8,.2,1)";

  // Zvětšení fotky: vyletí ze svého místa a při zavření se tam vrátí
  const okno = $("#foto"), foto = $("img", okno), misto = $(".foto-misto", okno), pozadi = $(".foto-pozadi", okno), popis = $(".foto-popis", okno), chci = $(".tlacitko", okno);
  let rada = [], i = 0, zavira = false;

  function rozmer() {
    const s = getComputedStyle(misto), m = $("img", rada[i]), pomer = m.naturalWidth / m.naturalHeight || .75;
    const w = misto.clientWidth - parseFloat(s.paddingLeft) * 2, h = misto.clientHeight - parseFloat(s.paddingTop);
    const sirka = Math.min(w, h * pomer);
    foto.style.width = sirka + "px"; foto.style.height = sirka / pomer + "px";
  }
  function ukaz(n) {
    rada[i].style.visibility = "";
    i = (n + rada.length) % rada.length;
    const a = rada[i], m = $("img", a), b = $("[data-chci]", a.closest(".kus"));
    a.style.visibility = hybe() ? "hidden" : "";
    foto.src = m.currentSrc || m.src; foto.alt = m.alt;
    const velka = new Image(); velka.src = a.href;
    velka.decode().then(() => { if (okno.open && rada[i] === a) foto.src = velka.src; }).catch(() => {});
    $("#foto-nazev").textContent = a.dataset.zvetsit;
    chci.textContent = b.firstChild.textContent;
    rozmer();
  }
  // poloha zvětšené fotky přesně nad náhledem, včetně ořezu a zaoblení
  function zNahledu() {
    const a = rada[i].getBoundingClientRect(), b = foto.getBoundingClientRect(), k = Math.max(a.width / b.width, a.height / b.height);
    const x = (b.width - a.width / k) / 2, y = (b.height - a.height / k) / 2;
    return { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${k})`, clipPath: `inset(${y}px ${x}px round ${16 / k}px)` };
  }
  const NA_MISTE = { transform: "none", clipPath: "inset(0px 0px round 16px)" };
  const ovladani = () => [pozadi, popis, ...$$(".kulate", okno)];

  function otevri(a) {
    rada = $$(".kus-foto", a.closest(".katalog")); i = rada.indexOf(a); zavira = false;
    okno.showModal(); ukaz(i); $(".zavrit", okno).focus({ preventScroll: true });
    if (!hybe()) return;
    foto.animate([zNahledu(), NA_MISTE], { duration: 480, easing: DORAZ });
    ovladani().forEach(e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-out" }));
  }
  async function zavri() {
    if (zavira) return;
    zavira = true;
    const a = rada[i];
    if (hybe()) {
      const r = a.getBoundingClientRect();
      if (r.bottom < 120 || r.top > innerHeight - 60) a.scrollIntoView({ block: "center", behavior: "instant" });
      foto.getAnimations().forEach(x => x.cancel());
      const let_ = { duration: 360, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" };
      ovladani().forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], let_));
      await foto.animate([NA_MISTE, zNahledu()], let_).finished.catch(() => {});
    }
    okno.close(); a.style.visibility = ""; a.focus({ preventScroll: true });
  }
  okno.addEventListener("close", () => { rada.forEach(a => a.style.visibility = ""); okno.getAnimations({ subtree: true }).forEach(x => x.cancel()); });
  okno.addEventListener("cancel", e => { e.preventDefault(); zavri(); });
  async function posun(smer) {
    if (zavira) return;
    const d = { duration: 150, easing: "ease-in", fill: "forwards" };
    if (hybe()) await foto.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-60 * smer}px)`, opacity: 0 }], d).finished.catch(() => {});
    if (!okno.open || zavira) return;
    ukaz(i + smer);
    foto.getAnimations().forEach(x => x.cancel());
    if (hybe()) foto.animate([{ transform: `translateX(${60 * smer}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: DORAZ });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-zvetsit]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); e.stopPropagation(); otevri(a);
  }, true);
  okno.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b === chci) { const t = $("[data-chci]", rada[i].closest(".kus")); okno.close(); t.click(); }
    else if (b) b.matches(".zavrit") ? zavri() : posun(b.matches(".dalsi") ? 1 : -1);
    else if (e.target !== foto && !e.target.closest(".foto-popis")) zavri();
  });
  okno.addEventListener("keydown", e => { if (e.key === "ArrowRight") posun(1); if (e.key === "ArrowLeft") posun(-1); });
  let dotyk = null;
  okno.addEventListener("touchstart", e => { dotyk = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  okno.addEventListener("touchend", e => { if (dotyk === null) return; const d = e.changedTouches[0].clientX - dotyk; dotyk = null; if (Math.abs(d) > 50) posun(d < 0 ? 1 : -1); });
  okno.addEventListener("wheel", e => e.preventDefault(), { passive: false });
  addEventListener("resize", () => { if (okno.open) rozmer(); });

  // Klubíčko odvíjí přízi podle posouvání stránky
  const kroky = $(".kroky"), obal = document.createElement("div");
  obal.className = "pribeh-prize"; kroky.before(obal);
  obal.innerHTML = `<svg class="prize" aria-hidden="true"><path/><g><circle r="18"/><path d="M-17-5C-8-13 6-13 15-9M-18 1C-8-7 8-7 18-2M-17 7C-8-1 8-1 17 5M-6 17C-11 12-12 8-11 4M1 18C-4 13-5 8-4 3M8 16C3 12 2 7 3 3"/></g></svg>`; obal.append(kroky);
  const nit = $(".prize path"), klubko = $(".prize g"), R = 18;
  let delka = 0;
  function natahni() {
    const o = obal.getBoundingClientRect(), b = $$("li", kroky).map(l => { const r = l.getBoundingClientRect(); return [r.left - o.left, r.top - o.top]; });
    const svisle = b[1][1] > b[0][1] + 10;
    let d;
    if (svisle) {
      const x = 12, konec = b[2][1] + 78;
      d = `M${x} ${b[0][1] + 30}`;
      for (const [y1, y2] of [[b[0][1] + 30, b[1][1] + 20], [b[1][1] + 20, b[2][1] + 20], [b[2][1] + 20, konec]]) { const h = (y2 - y1) / 3; d += `C${x + 14} ${y1 + h} ${x - 14} ${y1 + 2 * h} ${x} ${y2}`; }
    } else {
      const y = 24; d = `M${b[0][0] + 24} ${y}`;
      for (const [x1, x2] of [[b[0][0] + 24, b[1][0] + 8], [b[1][0] + 8, b[2][0] + 8], [b[2][0] + 8, o.width - R - 4]]) { const w = (x2 - x1) / 3; d += `C${x1 + w} ${y + 26} ${x1 + 2 * w} ${y - 26} ${x2} ${y}`; }
    }
    nit.setAttribute("d", d); delka = nit.getTotalLength(); nit.style.strokeDasharray = delka;
  }

  // Klubíčka za recenzemi se pomalu kutálejí
  const klubka = $$(".klubko").map((e, n) => ({ e, smer: n % 2 ? -1 : 1 }));
  let ceka = false;
  function kresli() {
    ceka = false;
    if (!delka) return;
    const v = innerHeight, r = obal.getBoundingClientRect();
    const p = hybe() ? Math.min(1, Math.max(0, (v * .88 - r.top) / (v * .5))) : 1;
    const bod = nit.getPointAtLength(delka * p);
    nit.style.strokeDashoffset = delka * (1 - p);
    klubko.setAttribute("transform", `translate(${bod.x} ${bod.y}) rotate(${delka * p / R * 57.3 % 360})`);
    for (const k of klubka) {
      const o = k.e.parentElement.getBoundingClientRect();
      if (o.bottom < -100 || o.top > v + 100) continue;
      const t = hybe() ? ((o.top + o.height / 2) / v - .5) * k.smer : 0;
      k.e.style.transform = `translateX(${t * 70}px) rotate(${t * 80}deg)`;
    }
  }
  const pozadej = () => { if (!ceka) { ceka = true; requestAnimationFrame(kresli); } };
  addEventListener("scroll", pozadej, { passive: true });
  new ResizeObserver(() => { natahni(); pozadej(); }).observe(obal);

  // Dort se postaví po patrech a zvířátko dosedne nahoru
  const svg = $("#kresba");
  function poskoc(g, zpozdeni, vyska) {
    g.animate([{ translate: `0 ${-vyska}px`, opacity: vyska > 30 ? 0 : 1, easing: "cubic-bezier(.5,0,.8,.6)" }, { translate: "0 0", opacity: 1, offset: .55, easing: "ease-out" }, { translate: "0 -7px", offset: .76, easing: "ease-in" }, { translate: "0 0" }], { duration: 560, delay: zpozdeni, fill: "backwards" });
  }
  function postav(zacatek = 0) {
    if (!hybe()) return;
    [...svg.children].filter(e => e.tagName === "g").forEach((g, n) => poskoc(g, zacatek + n * 130, 70));
  }
  $("#poptavka").addEventListener("input", e => {
    if (!hybe()) return;
    if (e.target.name === "patra" || e.target.name === "co") postav();
    else if (e.target.name === "barva" || e.target.name === "zvire") poskoc(svg.lastElementChild, 0, 22);
  });
  document.addEventListener("click", e => { if (e.target.closest("[data-chci]")) postav(650); });
  new IntersectionObserver((z, o) => { if (z[0].isIntersecting) { o.disconnect(); postav(); } }, { threshold: .5 }).observe(svg);

})();

// Podbarvení změny ve zprávě a zvířátko, které po kliknutí poskočí
(() => {
  const $ = (s, k = document) => k.querySelector(s);

  // Podbarvení řádku, který se ve zprávě právě změnil
  const pole = $("[name=zprava]"), obal = document.createElement("span"), stin = document.createElement("div");
  obal.className = "zprava-obal"; stin.className = "zprava-stin"; stin.setAttribute("aria-hidden", "true");
  pole.before(obal); obal.append(stin, pole);
  let drive = pole.value.split("\n");
  function podbarvi() {
    const ted = pole.value.split("\n");
    stin.style.width = pole.clientWidth + 2 + "px";
    stin.replaceChildren(...ted.map(r => { const d = document.createElement("div"); d.textContent = r; if (r && !drive.includes(r)) d.className = "zmena"; return d; }));
    stin.scrollTop = pole.scrollTop;
    drive = ted;
  }
  pole.addEventListener("scroll", () => { stin.scrollTop = pole.scrollTop; });
  $("#poptavka").addEventListener("input", e => { if (e.target === pole) { drive = pole.value.split("\n"); stin.replaceChildren(); } else podbarvi(); });
  document.addEventListener("click", e => { if (e.target.closest("[data-chci]")) podbarvi(); });

  // Zvířátko po kliknutí poskočí
  $("#kresba").addEventListener("click", e => {
    const g = e.currentTarget.lastElementChild;
    if (!g.contains(e.target) || !document.documentElement.classList.contains("pohyb")) return;
    g.animate([{ translate: "0 0", easing: "ease-out" }, { translate: "0 -34px", rotate: "-4deg", offset: .32, easing: "ease-in" }, { translate: "0 0", offset: .62, easing: "ease-out" }, { translate: "0 -9px", offset: .8, easing: "ease-in" }, { translate: "0 0" }].map(k => ({ rotate: "0deg", ...k })), { duration: 620 });
  });
})();
