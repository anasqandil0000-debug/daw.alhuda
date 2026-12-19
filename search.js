function attachSearch(inputId, containerId, categoryKey) {
  const input = document.getElementById(inputId);
  const container = document.getElementById(containerId);
  if (!input || !container || !window.DAW_DATA) return;

  const list = window.DAW_DATA[categoryKey] || [];
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const filtered = !q
      ? list
      : list.filter(item =>
          (item.title || "").toLowerCase().includes(q) ||
          (item.body || "").toLowerCase().includes(q) ||
          (item.source || "").toLowerCase().includes(q)
        );

    container.innerHTML = filtered.length
      ? filtered.map(item => `
          <article class="card reveal is-visible">
            <span class="tag">${item.tag}</span>
            <h3>${item.title}</h3>
            <p>${item.body}</p>
            <div class="source">${item.source}</div>
          </article>
        `).join("")
      : `<p style="color:var(--muted); text-align:center;">لا توجد نتائج مطابقة لبحثك.</p>`;
  });
}
