// Pixel da Meta "FôlegoPRO" (conta respire.pro). Loja de saúde: só carrega depois do "Aceitar"
// e nunca envia nome de produto nem de doença. Também leva a UTM do anúncio até a Kiwify.
(function () {
  var ID = "30084860431138691", CHAVE = "folego-cookies";
  var ler = function () { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
  var guardar = function (v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} };

  var utm = new URLSearchParams(location.search);
  Array.from(utm.keys()).forEach(function (k) { if (k.indexOf("utm_") !== 0) utm.delete(k); });
  if (utm.toString()) document.querySelectorAll('a[href*="pay.kiwify.com.br"], a[href="./"], a[href="asmakidspro.html"]').forEach(function (a) {
    var u = new URL(a.href); utm.forEach(function (v, k) { u.searchParams.set(k, v); }); a.href = u.href;
  });

  if (/asmakidspro/.test(location.pathname)) return; // o endereço já diz a doença da criança: aqui não há pixel nem aviso

  // O pixel envia o endereço da página: tira a UTM e a âncora (#dpoc), deixa só o fbclid
  function limpar() {
    var c = new URLSearchParams(location.search).get("fbclid"), alvo = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (alvo) alvo.scrollIntoView();
    history.replaceState(null, "", location.pathname + (c ? "?fbclid=" + encodeURIComponent(c) : ""));
  }
  function ligar() {
    if (window.fbq) return;
    limpar();
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("set", "autoConfig", false, ID); // sem coleta automática de botões e textos da página
    fbq("init", ID);
    fbq("track", "PageView");
  }
  document.addEventListener("click", function (e) {
    if (!window.fbq || !e.target.closest || !e.target.closest('a[href*="pay.kiwify.com.br"]')) return;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    fbq("track", "InitiateCheckout");
  });

  function perguntar() {
    if (document.getElementById("cookies")) return;
    var d = document.createElement("div");
    d.id = "cookies"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Aviso de privacidade");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99;max-width:560px;margin:auto;background:#fff;color:#2a2150;border:1px solid #cfc8ea;border-radius:16px;padding:14px 16px;box-shadow:0 8px 30px rgba(42,33,80,.25);font-size:16px;line-height:1.45";
    var b = "font:inherit;font-weight:700;min-height:44px;padding:8px 18px;border-radius:999px;cursor:pointer;border:2px solid #4b3a9b;background:#fff;color:#4b3a9b";
    d.innerHTML = '<p style="margin:0 0 10px">Podemos usar o Pixel da Meta (Facebook e Instagram) para saber se os nossos anúncios funcionam? Ele informa à Meta que você visitou esta loja e se clicou em comprar. A loja funciona igual se você recusar.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" data-v="sim" style="' + b + '">Aceitar</button><button type="button" data-v="nao" style="' + b + '">Recusar</button></div>';
    d.addEventListener("click", function (e) {
      var v = e.target.dataset.v; if (!v) return;
      var antes = ler(); guardar(v); d.remove();
      if (v === "sim") ligar(); else if (antes === "sim") location.reload(); // recarrega sem o pixel
    });
    document.body.appendChild(d);
  }
  var p = document.querySelector("footer .in"), r = document.createElement("button");
  r.type = "button"; r.textContent = "Privacidade e cookies";
  r.style.cssText = "font:inherit;background:none;border:0;padding:10px 0;color:inherit;text-decoration:underline;cursor:pointer;text-align:left";
  r.addEventListener("click", perguntar); p.appendChild(r);

  if (ler() === "sim") ligar(); else if (!ler()) perguntar();
})();
