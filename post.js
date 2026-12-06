import { createPostStore } from "./post-store.js";
import { esc, metaLine, catClass } from "./ui.js";
import { mountSubscribe } from "./subscribe.js";

var slug = new URLSearchParams(location.search).get("slug") || "";
var store = createPostStore({ slug: slug });
var article = document.getElementById("post");
var status = document.getElementById("post-status");
var paper = document.getElementById("paper");
var like = document.getElementById("like");
var likeCount = document.getElementById("like-count");
var shownId = null;

function setMeta(name, value, attr) {
  var el = document.querySelector("meta[" + (attr || "name") + '="' + name + '"]');
  if (el) el.setAttribute("content", value || "");
}

function render(s) {
  if (s.notFound) { article.hidden = true; status.textContent = "404"; return; }
  if (!s.post) { if (s.error) { article.hidden = true; status.textContent = s.error; } return; }
  var p = s.post;
  article.removeAttribute("aria-busy");
  if (shownId !== p.id) {
    shownId = p.id;
    document.title = p.seoTitle || p.title;
    setMeta("description", p.seoDescription);
    setMeta("og:title", p.seoTitle || p.title, "property");
    setMeta("og:description", p.seoDescription, "property");
    setMeta("og:image", p.coverUrl, "property");
    document.getElementById("title").textContent = p.title;
    document.getElementById("meta").innerHTML = metaLine(p);
    var cover = document.getElementById("cover");
    if (p.coverUrl) { cover.innerHTML = '<img src="' + esc(p.coverUrl) + '" alt="' + esc(p.coverAlt) + '">'; cover.hidden = false; }
    var body = document.getElementById("body");
    if (p.bodyHtml) body.innerHTML = p.bodyHtml;
    else body.replaceChildren.apply(body, (p.paragraphs || []).map(function (t) { var el = document.createElement("p"); el.textContent = t; return el; }));
  }
  var cats = s.categories || [];
  document.getElementById("cats").innerHTML = cats.map(function (c) {
    return '<a class="cat-tag ' + catClass(c.label) + '" href="blog.html?category=' + encodeURIComponent(c.slug) + '">' + esc(c.label) + "</a>";
  }).join("");
  // poems get a centred, airy page
  var isPoem = cats.some(function (c) { return String(c.label).trim().toLowerCase() === "mj poetry"; });
  paper.classList.toggle("poem", isPoem);
  like.hidden = false;
  like.setAttribute("aria-pressed", String(s.isLiked));
  like.disabled = s.liking;
  likeCount.textContent = s.likeCountLoaded && s.likeCount !== undefined ? String(s.likeCount) : "";
}

like.addEventListener("click", function () { store.toggleLike().catch(function () {}); });
store.subscribe(render);
render(store.getState());
store.start();

mountSubscribe(document.getElementById("subscribe-form"));
