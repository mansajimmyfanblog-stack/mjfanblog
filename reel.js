// Homepage tape reel: newest song on the left, cards zig-zag above and below the line.
import { SONGS, KINDS, esc, listenLinks, roleChips, reviewLink } from "./discography-data.js";

var track = document.getElementById("reel-track");
if (track) {
  var last = "";
  track.innerHTML = SONGS.map(function (s, i) {
    var k = KINDS[s.kind];
    var yearPill = s.year !== last ? '<span class="reel-year">' + esc(s.year) + "</span>" : "";
    last = s.year;
    var card =
      '<article class="reel-card ' + k.cls + '">' +
        '<span class="kind">' + esc(k.label) + "</span>" +
        "<h3>" + esc(s.title) + "</h3>" +
        (s.sub ? '<p class="sub">' + esc(s.sub) + "</p>" : "") +
        '<div class="roles">' + roleChips(s) + "</div>" +
        '<div class="acts">' + listenLinks(s) + reviewLink(s, "Review →") + "</div>" +
      "</article>";
    var up = i % 2 === 1;
    return '<li class="reel-item ' + k.cls + '">' +
      '<div class="reel-top">' + (up ? card : "") + "</div>" +
      '<div class="reel-mid">' + yearPill + '<span class="reel-dot"></span><span class="reel-date">' + esc(s.date) + "</span></div>" +
      '<div class="reel-bottom">' + (up ? "" : card) + "</div>" +
    "</li>";
  }).join("");
}
