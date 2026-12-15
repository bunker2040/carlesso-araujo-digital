/* Cookie banner LGPD — Carlesso & Araujo Advogados.
   Uso: incluir <script src="/cookie-banner.js" defer></script> em cada página.
   Só habilita analytics (Google Consent Mode) após "Aceitar". */
(function () {
  var KEY = 'ca_cookie_consent';           // 'accepted' | 'rejected'
  var choice = localStorage.getItem(KEY);

  // Google Consent Mode v2 — default negado até o usuário decidir
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  if (choice !== 'accepted') {
    gtag('consent', 'default', {
      ad_storage: 'denied', analytics_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
  } else {
    gtag('consent', 'default', {
      ad_storage: 'granted', analytics_storage: 'granted',
      ad_user_data: 'granted', ad_personalization: 'granted'
    });
  }

  if (choice) return; // já decidiu, não mostra o banner

  function grant(v) {
    localStorage.setItem(KEY, v);
    if (v === 'accepted') {
      gtag('consent', 'update', {
        ad_storage: 'granted', analytics_storage: 'granted',
        ad_user_data: 'granted', ad_personalization: 'granted'
      });
    }
    var b = document.getElementById('ca-cookie');
    if (b) b.parentNode.removeChild(b);
  }

  function build() {
    var el = document.createElement('div');
    el.id = 'ca-cookie';
    el.innerHTML =
      '<style>' +
      '#ca-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:960px;margin:0 auto;' +
      'background:#0f0d0b;color:#eae3d9;border:1px solid rgba(184,137,43,.5);border-radius:10px;' +
      'padding:18px 22px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;' +
      'font-family:Arial,Helvetica,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.45)}' +
      '#ca-cookie p{margin:0;font-size:14px;line-height:1.5;flex:1 1 320px;color:#d8d2c8}' +
      '#ca-cookie a{color:#c6a15b;text-decoration:underline}' +
      '#ca-cookie .btns{display:flex;gap:10px;flex:0 0 auto}' +
      '#ca-cookie button{cursor:pointer;border-radius:6px;padding:10px 18px;font-size:14px;font-weight:600;border:1px solid #c6a15b}' +
      '#ca-cookie .ok{background:#c6a15b;color:#0f0d0b}' +
      '#ca-cookie .no{background:transparent;color:#c6a15b}' +
      '</style>' +
      '<p>Usamos cookies para medir a audiência e melhorar a sua experiência. ' +
      'Você pode aceitar ou recusar os cookies não essenciais. ' +
      'Saiba mais na <a href="/privacidade.html">Política de Privacidade</a>.</p>' +
      '<div class="btns">' +
      '<button class="no" id="ca-no">Recusar</button>' +
      '<button class="ok" id="ca-ok">Aceitar</button>' +
      '</div>';
    document.body.appendChild(el);
    document.getElementById('ca-ok').onclick = function () { grant('accepted'); };
    document.getElementById('ca-no').onclick = function () { grant('rejected'); };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
