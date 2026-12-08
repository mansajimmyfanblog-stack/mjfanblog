// Homepage discography line: newest song on the left, no cards.
import { SONGS, KINDS, esc, reviewLink } from "./discography-data.js";

var track = document.getElementById("reel-track");
if (track) {
  var last = "";
  track.innerHTML = SONGS.map(function (s) {
    var k = KINDS[s.kind];
    var year = s.year !== last ? '<span class="reel-year">' + esc(s.year) + "</span>" : "";
    last = s.year;
    var listen = s.links.filter(function (l) { return l[1]; }).map(function (l) {
      return '<a class="reel-listen" href="' + esc(l[1]) + '" target="_blank" rel="noopener" aria-label="' + esc(l[0] + ": " + s.title) + '">▶ ' + esc(l[0]) + "</a>";
    }).join("");
    return '<li class="reel-item ' + k.cls + '">' +
      '<div class="reel-yearrow">' + year + "</div>" +
      '<span class="reel-dot" aria-hidden="true"></span>' +
      '<div class="reel-info">' +
        '<p class="reel-meta">' + esc(s.date) + " · " + esc(k.label) + "</p>" +
        "<h3>" + esc(s.title) + "</h3>" +
        (s.sub ? '<p class="sub">' + esc(s.sub) + "</p>" : "") +
        '<div class="reel-links">' + listen + reviewLink(s, "Review →") + "</div>" +
      "</div>" +
    "</li>";
  }).join("");
}
