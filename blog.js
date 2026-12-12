import { createBlogFeedStore } from "./blog-feed-store.js";
import { esc, catClass, catMap, featuredItem, shelfItem } from "./ui.js";
import { mountSubscribe } from "./subscribe.js";
import { SONGS } from "./discography-data.js";

// release date of each song, keyed by its blog post's slug (from the discography)
var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
function releaseTime(d) {
  var m = String(d || "").trim().match(/^(?:(\d{1,2})\s+)?([A-Za-z]{3})[a-z]*\s+(\d{4})$/);
  if (!m || !(m[2].toLowerCase() in MONTHS)) return NaN;
  return Date.UTC(+m[3], MONTHS[m[2].toLowerCase()], m[1] ? +m[1] : 1);
}
var RELEASED = {};
SONGS.forEach(function (s) { if (s.review) RELEASED[s.review] = releaseTime(s.date); });

// latest release first; a post with no song in the discography goes by the date it was posted,
// and any post with no date at all keeps its place at the end
// posts that always sit at the end of the MJ Originals shelf, in this order
var LAST = ["mj-part-ii"];

function byRelease(items) {
  return items.map(function (p, i) {
    var t = RELEASED[p.slug];
    if (t === undefined || isNaN(t)) t = Date.parse(p.dateISO || "");
    var last = LAST.indexOf(p.slug);
    if (last !== -1) t = -1e15 - last; // older than any real date
    return { p: p, i: i, t: t };
  })
    .sort(function (a, b) {
      var ak = !isNaN(a.t), bk = !isNaN(b.t);
      if (ak && bk && a.t !== b.t) return b.t - a.t;
      if (ak !== bk) return ak ? -1 : 1;
      return a.i - b.i;
    })
    .map(function (x) { return x.p; });
}

var params = new URLSearchParams(location.search);
var chips = document.getElementById("chips");
var featured = document.getElementById("featured");
var groups = document.getElementById("groups");
var list = document.getElementById("feed");
var status = document.getElementById("feed-status");
var more = document.getElementById("more");
var wantedCategory = params.get("category");
var appliedWanted = false;

// shelf order; each post sits on the first shelf it belongs to
var ORDER = ["mj original", "mj poetry", "mj others"];
// load posts 100 at a time (the most Wix returns per page) so the shelves hold every post
var feed = createBlogFeedStore({ pageSize: 100 });

function labelsOf(p, map) {
  return (p.categoryIds || []).map(function (id) { return String(map[id] || "").trim().toLowerCase(); });
}

function render(s) {
  var cats = (s.categories || []).filter(function (c) { return c.postCount > 0; });
  if (!appliedWanted && wantedCategory && cats.length) {
    appliedWanted = true;
    var hit = cats.find(function (c) { return c.slug === wantedCategory; });
    if (hit) { feed.setActiveCategoryId(hit.id); return; }
  }
  chips.innerHTML = '<button class="chip" type="button" data-cat="" aria-pressed="' + String(!s.activeCategoryId) + '">All Posts</button>' +
    cats.map(function (c) {
      return '<button class="chip ' + catClass(c.label) + '" type="button" data-cat="' + esc(c.id) + '" aria-pressed="' + String(s.activeCategoryId === c.id) + '">' + esc(c.label) + "</button>";
    }).join("");

  if (s.posts === null) { list.setAttribute("aria-busy", "true"); return; }
  list.removeAttribute("aria-busy");
  var map = catMap(s.categories);
  var posts = s.posts.slice();
  var unfiltered = !s.activeCategoryId && !s.activeTagId;
  // newest post leads the page when nothing is filtered
  var lead = unfiltered && posts.length ? posts.shift() : null;
  featured.innerHTML = lead ? featuredItem(lead, map) : "";
  featured.hidden = !lead;

  if (unfiltered) {
    // the shelves show the whole blog: keep fetching until every post is in
    if (s.hasMore && !s.loadingMore && !s.error) feed.loadMore().catch(function () {});
    var byName = {};
    cats.forEach(function (c) { byName[String(c.label).trim().toLowerCase()] = c; });
    var buckets = {};
    var rest = [];
    posts.forEach(function (p) {
      var ls = labelsOf(p, map);
      var key = ORDER.find(function (k) { return ls.indexOf(k) !== -1; });
      if (key && byName[key]) (buckets[key] = buckets[key] || []).push(p); else rest.push(p);
    });
    var html = "";
    ORDER.forEach(function (k) {
      var c = byName[k];
      var items = buckets[k] || [];
      if (!c || !items.length) return;
      if (k === "mj original") items = byRelease(items);
      html += '<section class="shelf-group ' + catClass(c.label) + '"><h2 class="shelf-head">' + esc(c.label) + "</h2>" +
        '<ul class="shelf">' + items.map(function (p) { return shelfItem(p, map); }).join("") + "</ul></section>";
    });
    if (rest.length) html += '<ul class="shelf">' + rest.map(function (p) { return shelfItem(p, map); }).join("") + "</ul>";
    groups.innerHTML = html;
    groups.hidden = false;
    list.hidden = true;
  } else {
    groups.hidden = true;
    list.innerHTML = posts.map(function (p) { return shelfItem(p, map); }).join("");
    list.hidden = !posts.length;
  }
  status.textContent = s.error ? s.error : "";
  more.hidden = !s.hasMore || unfiltered;
  more.disabled = s.loadingMore;
}

chips.addEventListener("click", function (e) {
  var b = e.target.closest("button[data-cat]");
  if (!b) return;
  feed.setActiveCategoryId(b.dataset.cat || null);
});
more.addEventListener("click", function () { feed.loadMore().catch(function () {}); });

feed.subscribe(render);
render(feed.getState());
feed.start();

mountSubscribe(document.getElementById("subscribe-form"));
