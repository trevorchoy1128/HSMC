/* 重點卡 body — STUB. Another thread replaces this whole file with the real concept cards.
   Contract used by index.html:
     HMCard.has(id)          -> true if this file has a card for concept id (number)
     HMCard.render(el, id, h) fills element el with the card. h = {esc, conceptHref, practiceHref, data}
       esc(s)                      HTML-escape
       conceptHref(id)             "#c<id>"
       practiceHref(qid, label, fromId)  "practice.html?q=…&p=…&from=…"
       data                        app/data.json ({books, concepts, questions, conceptParts})
   When has(id) is false, index.html draws its own fallback card (name, 考試點答, aliases).
   This file may inject its own CSS, e.g. document.head.insertAdjacentHTML('beforeend','<style>…</style>'). */
window.HMCard = {
  has: function (id) { return false; },
  render: function (el, id, h) {}
};
