(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let activeCat = "전체";
  let query = "";

  // 사이트 정보
  document.title = SITE.title;
  $("site-title").textContent = SITE.title;
  $("site-sub").textContent = SITE.subtitle;
  $("updated").textContent = "마지막 수정 " + SITE.updated;
  $("contact").textContent = SITE.contact ? "문의: " + SITE.contact : "";

  // 카테고리 버튼
  const cats = ["전체", ...CATEGORIES];
  $("cats").innerHTML = cats.map((c) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === activeCat}">${esc(c)}</button>`).join("");
  $("cats").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    activeCat = b.dataset.cat;
    $("cats").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    render();
  });

  // 검색
  let t;
  $("q").addEventListener("input", (e) => {
    clearTimeout(t);
    t = setTimeout(() => { query = e.target.value.trim(); render(); }, 120);
  });

  const haystack = (d) => [d.title, d.category, d.desc, d.note, ...(d.tags || []), ...(d.steps || []), ...(d.files || []).map((f) => f.name)].join(" ").toLowerCase();

  const terms = () => query.toLowerCase().split(/\s+/).filter(Boolean);

  const hl = (text) => {
    let s = esc(text);
    terms().forEach((w) => {
      const re = new RegExp("(" + esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      s = s.replace(re, "<mark>$1</mark>");
    });
    return s;
  };

  const dl = '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';

  function card(d) {
    const steps = (d.steps || []).length ? `<h3>${esc(d.stepsTitle || "절차")}</h3><ol class="steps">${d.steps.map((s) => { const [main, ...sub] = String(s).split("\n"); return `<li>${hl(main)}${sub.map((x) => `<span class="sub">${hl(x)}</span>`).join("")}</li>`; }).join("")}</ol>` : "";
    const files = (d.files || []).length
      ? `<h3>첨부파일</h3><div class="files">${d.files.map((f) => {
          const ext = (f.path.match(/\.[^./]+$/) || [""])[0];
          const saveAs = f.saveAs || (f.name + ext);
          return `<a href="${esc(f.path)}" download="${esc(saveAs)}">${dl}${esc(f.name)}</a>`;
        }).join("")}</div>`
      : "";
    const desc = d.desc ? `<p class="desc">${hl(d.desc)}</p>` : "";
    const note = d.note ? `<h3>참고</h3><p class="note">${hl(d.note)}</p>` : "";
    return `
      <details class="card" id="${esc(d.id)}">
        <summary>
          <div class="row1">
            <span class="title">${hl(d.title)}</span>
            ${d.category ? `<span class="badge">${esc(d.category)}</span>` : ""}
            ${d.example ? '<span class="badge ex">예시</span>' : ""}
          </div>
          <div class="meta">
            ${(d.steps || []).length ? `<span>절차 ${d.steps.length}단계</span>` : ""}
            ${(d.files || []).length ? `<span>첨부 ${d.files.length}개</span>` : ""}
          </div>
          ${(d.tags || []).length ? `<div class="tags">${d.tags.map((x) => `<span>#${hl(x)}</span>`).join("")}</div>` : ""}
        </summary>
        <div class="body">
          ${desc}${steps}${files}${note}
          <div class="actions">
            <span>${d.updated ? "수정 " + esc(d.updated) : ""}</span>
            <button class="copy" type="button" data-id="${esc(d.id)}">이 서류 링크 복사</button>
          </div>
        </div>
      </details>`;
  }

  function render() {
    const ts = terms();
    const list = DOCS.filter((d) => (activeCat === "전체" || d.category === activeCat) && ts.every((w) => haystack(d).includes(w)));
    $("list").innerHTML = list.map(card).join("");
    $("count").textContent = `${list.length}개 서류`;
    $("empty").hidden = list.length > 0;
    if (ts.length && list.length <= 3) $("list").querySelectorAll("details").forEach((x) => (x.open = true));
  }

  // 특정 서류 링크 복사 (텔레그램에 서류 하나만 공유할 때)
  $("list").addEventListener("click", async (e) => {
    const b = e.target.closest(".copy");
    if (!b) return;
    const url = location.href.split("#")[0] + "#" + b.dataset.id;
    try {
      await navigator.clipboard.writeText(url);
      b.textContent = "복사됨 ✓";
    } catch {
      prompt("아래 링크를 복사하세요", url);
    }
    setTimeout(() => (b.textContent = "이 서류 링크 복사"), 1500);
  });

  // 주소 끝에 #서류id 가 있으면 그 서류를 열어서 보여줌
  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el) { el.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  }

  render();
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
})();
