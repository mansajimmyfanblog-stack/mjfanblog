import { createBlogFeedStore } from "./blog-feed-store.js";
import { esc, trackItem } from "./ui.js";
import { mountSubscribe } from "./subscribe.js";

var params = new URLSearchParams(location.search);
var chips = document.getElementById("chips");
var list = document.getElementById("feed");
var status = document.getElementById("feed-status");
var more = document.getElementById("more");
var wantedCategory = params.get("category");
var appliedWanted = false;

var feed = createBlogFeedStore();

function render(s) {
  // category chips: "All Posts" then the owner's categories that have posts
  var cats = (s.categories || []).filter(function (c) { return c.postCount > 0; });
  if (!appliedWanted && wantedCategory && cats.length) {
    appliedWanted = true;
    var hit = cats.find(function (c) { return c.slug === wantedCategory; });
    if (hit) { feed.setActiveCategoryId(hit.id); return; }
  }
  chips.innerHTML = '<button class="chip" type="button" data-cat="" aria-pressed="' + String(!s.activeCategoryId) + '">All Posts</button>' +
    cats.map(function (c) {
      return '<button class="chip" type="button" data-cat="' + esc(c.id) + '" aria-pressed="' + String(s.activeCategoryId === c.id) + '">' + esc(c.label) + "</button>";
    }).join("");

  if (s.posts === null) { list.setAttribute("aria-busy", "true"); return; }
  list.removeAttribute("aria-busy");
  list.innerHTML = s.posts.map(trackItem).join("");
  list.hidden = !s.posts.length;
  status.textContent = s.error ? s.error : "";
  more.hidden = !s.hasMore;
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
