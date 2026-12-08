// Discography page: filter buttons and a timeline with expandable credits.
import { SONGS, KINDS, esc, listenLinks, roleChips, reviewLink } from "./discography-data.js";

var list = document.getElementById("disco-list");
var filters = document.querySelectorAll("[data-filter]");
var current = "all";

function render() {
  var last = "";
  list.innerHTML = SONGS.map(function (s, i) {
    if (current !== "all" && s.kind !== current) return "";
    var k = KINDS[s.kind];
    var year = s.year !== last ? '<li class="disco-year"><span>' + esc(s.year) + "</span></li>" : "";
    last = s.year;
    var id = "credits-" + i;
    return year +
      '<li class="disco-row ' + k.cls + '">' +
        '<span class="disco-dot" aria-hidden="true"></span>' +
        '<div class="disco-card">' +
          '<div class="disco-main">' +
            '<span class="disco-date">' + esc(s.date) + "</span>" +
            '<div class="disco-title">' +
              "<h2>" + esc(s.title) + "</h2>" +
              (s.sub ? '<p class="sub">' + esc(s.sub) + "</p>" : "") +
              '<p class="disco-summary">' + esc(k.label) + " · " + esc(s.roles.join(", ")) + "</p>" +
            "</div>" +
            '<div class="acts">' + reviewLink(s, "Review →") + listenLinks(s) +
              '<button type="button" class="more" aria-expanded="false" aria-controls="' + id + '" aria-label="Show credits for ' + esc(s.title) + '">' +
                '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>' +
              "</button>" +
            "</div>" +
          "</div>" +
          '<div class="disco-credits" id="' + id + '" hidden>' +
            '<span class="label">HER ROLE</span>' +
            '<div><div class="roles">' + roleChips(s) + "</div>" +
            '<p class="others">' + esc(s.others) + "</p></div>" +
          "</div>" +
        "</div>" +
      "</li>";
  }).join("");
}

list.addEventListener("click", function (e) {
  var btn = e.target.closest(".more");
  if (!btn) return;
  var open = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", String(!open));
  document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
});

filters.forEach(function (b) {
  b.addEventListener("click", function () {
    current = b.getAttribute("data-filter");
    filters.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    render();
  });
});

render();

import { mountSubscribe } from "./subscribe.js";
mountSubscribe(document.getElementById("subscribe-form"));
