export function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function postHref(slug) {
  return "post.html?slug=" + encodeURIComponent(slug);
}

export function metaLine(p) {
  var bits = [];
  if (p.authorName) bits.push("<span>" + esc(p.authorName) + "</span>");
  if (p.dateLabel) bits.push('<time datetime="' + esc(p.dateISO) + '">' + esc(p.dateLabel) + "</time>");
  if (p.minutesToRead) bits.push("<span>" + p.minutesToRead + " min read</span>");
  return bits.join("");
}

export function trackItem(p, i) {
  var n = String(i + 1).padStart(2, "0");
  return '<li class="track"><a href="' + postHref(p.slug) + '">' +
    '<span class="track-no" aria-hidden="true">' + n + "</span>" +
    "<div><h3>" + esc(p.title) + "</h3>" +
    (p.excerpt ? "<p>" + esc(p.excerpt) + "</p>" : "") +
    '<div class="meta">' + metaLine(p) + "</div></div>" +
    '<div class="track-cover">' + (p.coverUrl ? '<img src="' + esc(p.coverUrl) + '" alt="' + esc(p.coverAlt) + '" loading="lazy">' : "") + "</div>" +
    "</a></li>";
}
