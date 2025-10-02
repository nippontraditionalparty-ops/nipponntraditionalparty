// assets/js/main.js
document.addEventListener('DOMContentLoaded', () => {
  // ニュースをJSONから読み込む例（_data/news.json があればFetch）
  const newsList = document.getElementById('news-list');
  if (!newsList) return;
  fetch('_data/news.json').then(r => {
    if (!r.ok) throw new Error('no news file');
    return r.json();
  }).then(news => {
    newsList.innerHTML = news.slice(0,5).map(item =>
      `<li><time datetime="${item.date}">${item.date}</time> ${escapeHtml(item.title)}</li>`
    ).join('');
  }).catch(()=>{/* 静的HTMLを表示 */});
});

function escapeHtml(s){ return s.replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }
