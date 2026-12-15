/* Letras legíveis no celular — Carlesso & Araujo (15/12/2026).
   No celular (até 768px) aumenta qualquer texto pequeno:
   - parágrafos, listas, perguntas e textos longos: mínimo 16px
   - rótulos em CAIXA ALTA / espaçados: mínimo 12px
   - demais textos curtos (botões, etiquetas): mínimo 14px */
(function () {
  var MQ = window.matchMedia('(max-width: 768px)');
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
