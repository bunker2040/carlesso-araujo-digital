/* Letras legíveis no celular — Carlesso & Araujo (15/12/2026).
   No celular (até 768px) aumenta qualquer texto pequeno:
   - parágrafos, listas, perguntas e textos longos: mínimo 16px
   - rótulos em CAIXA ALTA / espaçados: mínimo 12px
   - demais textos curtos (botões, etiquetas): mínimo 14px */
(function () {
  var MQ = window.matchMedia('(max-width: 768px)');
  // Layout no celular: colunas lado a lado viram 1 coluna e nada passa da largura da tela
  var st = document.createElement('style');
  st.textContent = '@media (max-width:768px){' +
    'html,body{overflow-x:clip !important;max-width:100%}' +
    '[style*="grid-template-columns:1fr 1fr"],[style*="grid-template-columns: 1fr 1fr"],[style*="grid-template-columns:repeat(2"],[style*="grid-template-columns:repeat(3"],[style*="grid-template-columns:repeat(4"]{grid-template-columns:1fr !important;gap:28px !important}' +
    '[style*="padding-top:60px"]{padding-top:0 !important}' +
    'img,video,iframe,table{max-width:100% !important}' +
    '.hero-geo,.hero-orb{max-width:100vw !important;overflow:hidden}' +
  '}';
  (document.head || document.documentElement).appendChild(st);

  function hasOwnText(el) {
    for (var n = el.firstChild; n; n = n.nextSibling)
      if (n.nodeType === 3 && n.nodeValue.trim().length > 1) return true;
    return false;
  }
  function fix() {
    if (!MQ.matches) return;
    var all = document.body.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i], tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'svg' || el.closest('svg')) continue;
      if (!hasOwnText(el)) continue;
      var cs = getComputedStyle(el), fs = parseFloat(cs.fontSize);
      if (!fs) continue;
      var txt = el.textContent.trim();
      var label = cs.textTransform === 'uppercase' || parseFloat(cs.letterSpacing) > 1;
      var longText = /^(P|LI|DD|SUMMARY|BLOCKQUOTE|TD)$/.test(tag) || txt.length > 70;
      var min = longText && !label ? 16 : (label ? 12 : 14);
      if (fs < min) {
        el.style.setProperty('font-size', min + 'px', 'important');
        if (longText) el.style.setProperty('line-height', '1.6', 'important');
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
  window.addEventListener('load', fix);
})();
