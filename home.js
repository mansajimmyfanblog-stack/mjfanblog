import { fetchPosts } from "./posts.js";
import { fetchBlogCategories } from "./taxonomy.js";
import { trackItem, catMap } from "./ui.js";
import { mountSubscribe } from "./subscribe.js";

var list = document.getElementById("latest");
var status = document.getElementById("latest-status");

Promise.all([fetchPosts({ limit: 3 }), fetchBlogCategories().catch(function () { return []; })]).then(function (r) {
  var posts = (r[0] && r[0].posts) || [];
  var map = catMap(r[1]);
  list.innerHTML = posts.map(function (p, i) { return trackItem(p, i, map); }).join("");
  list.hidden = !posts.length;
}).catch(function (e) {
  list.hidden = true;
  status.textContent = (e && e.message) || "";
}).finally(function () {
  list.removeAttribute("aria-busy");
});

mountSubscribe(document.getElementById("subscribe-form"));
