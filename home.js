import { fetchPosts } from "./posts.js";
import { trackItem } from "./ui.js";
import { mountSubscribe } from "./subscribe.js";

var list = document.getElementById("latest");
var status = document.getElementById("latest-status");

fetchPosts({ limit: 3 }).then(function (page) {
  var posts = (page && page.posts) || [];
  list.innerHTML = posts.map(trackItem).join("");
  list.hidden = !posts.length;
}).catch(function (e) {
  list.hidden = true;
  status.textContent = (e && e.message) || "";
}).finally(function () {
  list.removeAttribute("aria-busy");
});

mountSubscribe(document.getElementById("subscribe-form"));
