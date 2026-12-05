
  const WA_NUMBER = "5492646609625";
  const IG_USER = "nexora_tech_arenas";

  function contactUrl(text){
    if (WA_NUMBER) return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
    return "https://ig.me/m/" + IG_USER;
  }
  const channel = WA_NUMBER ? "WhatsApp" : "Instagram";

  const topics = [
    { key:"Mi equipo falla", title:"Revisamos tu PC o celular", text:"Lentitud, virus, pantalla, batería o programas que no andan. Te decimos qué tiene y cuánto cuesta arreglarlo.", msg:"Hola NEXORA TECH, necesito soporte técnico para mi equipo." },
    { key:"Quiero una web", title:"Tu negocio en internet", text:"Armamos un sitio claro y rápido, que se vea bien en el celular y facilite que tus clientes te escriban.", msg:"Hola NEXORA TECH, quiero una página web para mi negocio." },
    { key:"Quiero vender online", title:"Una tienda online a tu medida", text:"Catálogo, carrito y medios de contacto para que vendas tus productos las 24 horas.", msg:"Hola NEXORA TECH, quiero armar una tienda online." },
    { key:"Dominio y hosting", title:"Tu nombre y tu espacio online", text:"Registramos tu dominio y dejamos tu sitio alojado y funcionando, con la configuración hecha.", msg:"Hola NEXORA TECH, necesito un dominio y hosting." }
  ];

  const chips = document.getElementById("chips");
  const result = document.getElementById("result");

  function show(i, animate){
    const t = topics[i];
    [...chips.children].forEach((c,idx)=>c.setAttribute("aria-pressed", String(idx===i)));
    result.innerHTML = "";
    const h = document.createElement("h3"); h.textContent = t.title;
    const p = document.createElement("p"); p.textContent = t.text;
    const a = document.createElement("a");
    a.className = "btn"; a.target = "_blank"; a.rel = "noopener";
    a.href = contactUrl(t.msg); a.textContent = "Consultar por " + channel;
    result.append(h,p,a);
    if (animate){ result.classList.remove("swap"); void result.offsetWidth; result.classList.add("swap"); }
  }

  topics.forEach((t,i)=>{
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = t.key;
    b.setAttribute("aria-pressed","false");
    b.addEventListener("click",()=>show(i,true));
    chips.appendChild(b);
  });
  show(0,false);

  document.getElementById("send").addEventListener("click",()=>{
    const n = document.getElementById("nombre").value.trim();
    const m = document.getElementById("msg").value.trim();
    const text = "Hola NEXORA TECH" + (n ? ", soy " + n : "") + ". " + (m || "Quisiera hacer una consulta.");
    window.open(contactUrl(text), "_blank", "noopener");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
