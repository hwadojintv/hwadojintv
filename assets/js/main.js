/* 화도진티비 홈페이지 — 공통 스크립트
   하는 일: ① 모바일 메뉴 ② 포트폴리오 필터 ③ 유튜브 썸네일 자동 표시
             ④ 스크롤 등장 효과 ⑤ 연도 표시
   의존성 없음(바닐라 JS). */
(function () {
  "use strict";

  /* ---------- ① 모바일 메뉴 ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- ③ 유튜브 썸네일 ----------
     카드에 data-youtube="영상ID" 만 넣으면 썸네일이 자동으로 붙습니다.
     예) <a class="pcard" data-youtube="dQw4w9WgXcQ" href="https://youtu.be/dQw4w9WgXcQ">
     영상 ID가 없으면 그라데이션 자리표시자가 그대로 보입니다. */
  document.querySelectorAll("[data-youtube]").forEach(function (card) {
    var id = (card.getAttribute("data-youtube") || "").trim();
    if (!id) return;
    var holder = card.querySelector(".pmedia");
    if (!holder) return;
    var img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = (card.querySelector("h3") || {}).textContent || "화도진티비 작업 영상";
    img.src = "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/hqdefault.jpg";
    img.onload = function () {
      var ph = holder.querySelector(".ph");
      if (ph) ph.remove();
    };
    holder.appendChild(img);
    if (card.tagName === "A") card.setAttribute("target", "_blank");
    if (card.tagName === "A") card.setAttribute("rel", "noopener");
  });

  /* ---------- ② 포트폴리오 필터 ---------- */
  var filterBar = document.querySelector("[data-filters]");
  if (filterBar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-kind]"));
    var buttons = Array.prototype.slice.call(filterBar.querySelectorAll(".filter"));

    function apply(kind) {
      cards.forEach(function (card) {
        var kinds = (card.getAttribute("data-kind") || "").split(/\s+/);
        var show = kind === "all" || kinds.indexOf(kind) > -1;
        card.hidden = !show;
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-filter") === kind ? "true" : "false");
      });
      var live = document.getElementById("filter-status");
      if (live) {
        var n = cards.filter(function (c) { return !c.hidden; }).length;
        live.textContent = n + "개의 작업을 보고 있습니다.";
      }
    }

    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      apply(btn.getAttribute("data-filter"));
    });

    /* 주소 끝에 #drone 처럼 오면 그 필터로 바로 열기 */
    var hash = (location.hash || "").replace("#", "");
    var has = buttons.some(function (b) { return b.getAttribute("data-filter") === hash; });
    apply(has ? hash : "all");
  }

  /* ---------- ④ 스크롤 등장 효과 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- ⑤ 연도 ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
