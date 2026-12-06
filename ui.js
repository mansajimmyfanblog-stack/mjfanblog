export function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function postHref(slug) {
  return "post.html?slug=" + encodeURIComponent(slug);
}

// One colour per category, by its name; anything else falls back to lilac.
var COLORS = { "mj original": "peach", "mj poetry": "mint", "mj others": "lilac" };
export function catClass(label) {
  return "cat-" + (COLORS[String(label || "").trim().toLowerCase()] || "lilac");
}

// id -> label, from the categories the blog layer returns
export function catMap(categories) {
  var m = {};
  (categories || []).forEach(function (c) { m[c.id] = c.label; });
  return m;
}

export function postCat(p, map) {
  var ids = p.categoryIds || [];
  for (var i = 0; i < ids.length; i++) if (map && map[ids[i]]) return map[ids[i]];
  return "";
}

export function metaLine(p) {
  var bits = [];
  if (p.authorName) bits.push("<span>" + esc(p.authorName) + "</span>");
  if (p.dateLabel) bits.push('<time datetime="' + esc(p.dateISO) + '">' + esc(p.dateLabel) + "</time>");
  if (p.minutesToRead) bits.push("<span>" + p.minutesToRead + " min read</span>");
  return bits.join("");
}

function cover(p, cls) {
  return '<div class="' + cls + '">' + (p.coverUrl ? '<img src="' + esc(p.coverUrl) + '" alt="' + esc(p.coverAlt) + '" loading="lazy">' : "") + "</div>";
}

function tag(label) {
  return label ? '<span class="cat-tag">' + esc(label) + "</span>" : "";
}

export function trackItem(p, i, map) {
  var n = String(i + 1).padStart(2, "0");
  return '<li class="track ' + catClass(postCat(p, map)) + '"><a href="' + postHref(p.slug) + '">' +
    '<span class="track-no" aria-hidden="true">' + n + "</span>" +
    "<div><h3>" + esc(p.title) + "</h3>" +
    (p.excerpt ? "<p>" + esc(p.excerpt) + "</p>" : "") +
    '<div class="meta">' + metaLine(p) + "</div></div>" +
    cover(p, "track-cover") +
    "</a></li>";
}

export function featuredItem(p, map) {
  var label = postCat(p, map);
  return '<a class="featured ' + catClass(label) + '" href="' + postHref(p.slug) + '">' +
    cover(p, "featured-cover") +
    '<div class="featured-text">' + tag(label) +
    "<h2>" + esc(p.title) + "</h2>" +
    (p.excerpt ? "<p>" + esc(p.excerpt) + "</p>" : "") +
    '<div class="meta">' + metaLine(p) + "</div></div></a>";
}

export function shelfItem(p, map) {
  var label = postCat(p, map);
  return '<li class="' + catClass(label) + '"><a href="' + postHref(p.slug) + '">' +
    cover(p, "shelf-cover") +
    tag(label) +
    "<h3>" + esc(p.title) + "</h3>" +
    '<div class="meta">' + metaLine(p) + "</div></a></li>";
}
