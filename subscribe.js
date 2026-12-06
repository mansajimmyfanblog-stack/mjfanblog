import { createFormStore, FORM_ERROR } from "./form-store.js";
import { esc } from "./ui.js";

var FORM_ID = "e6880b66-6aaa-4777-a2f3-25cf10662cc2";

export function mountSubscribe(formEl) {
  if (!formEl) return;
  var store = createFormStore({ formId: FORM_ID });
  var built = false;

  function build(s) {
    var html = "";
    s.form.fields.forEach(function (f) {
      var type = f.control === "email" ? "email" : f.control === "phone" ? "tel" : "text";
      var mark = f.required && s.form.requiredIndicator !== "NONE" ? "*" : "";
      html += '<label for="' + esc(f.target) + '"' + (f.showLabel === false ? ' class="skip"' : "") + ">" + esc(f.label) + mark + "</label>";
      html += '<div class="row"><input id="' + esc(f.target) + '" name="' + esc(f.target) + '" type="' + type + '" autocomplete="email"' + (f.placeholder ? ' placeholder="' + esc(f.placeholder) + '"' : "") + ">";
      html += '<button class="btn" type="submit">' + esc(s.form.submitText || "SUBSCRIBE") + "</button></div>";
      html += '<p class="err" data-err="' + esc(f.target) + '" role="alert" hidden></p>';
    });
    html += '<p class="err" data-err="form" role="alert" hidden></p>';
    formEl.innerHTML = html;
    built = true;
  }

  function render(s) {
    if (!s.form) return;
    if (s.outcome) {
      if (s.outcome.url) { if (s.outcome.newTab) window.open(s.outcome.url, "_blank"); else location.href = s.outcome.url; return; }
      var msg = (s.outcome.message || "").split("\n").filter(Boolean).map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("<br>");
      formEl.innerHTML = '<p class="done"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>' + msg + "</p>";
      return;
    }
    if (!built) build(s);
    s.form.fields.forEach(function (f) {
      var input = formEl.querySelector('[name="' + CSS.escape(f.target) + '"]');
      var errEl = formEl.querySelector('[data-err="' + CSS.escape(f.target) + '"]');
      var err = s.errors[f.target];
      if (input) { if (err) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid"); }
      if (errEl) { errEl.textContent = err || ""; errEl.hidden = !err; }
    });
    var formErr = formEl.querySelector('[data-err="form"]');
    if (formErr) { formErr.textContent = s.errors[FORM_ERROR] || ""; formErr.hidden = !s.errors[FORM_ERROR]; }
    var btn = formEl.querySelector("button[type=submit]");
    if (btn) { btn.disabled = s.loading; btn.setAttribute("aria-busy", String(s.loading)); }
  }

  formEl.addEventListener("input", function (e) { if (e.target.name) store.setValue(e.target.name, e.target.value); });
  formEl.addEventListener("focusout", function (e) { if (e.target.name) store.validate(e.target.name); });
  formEl.addEventListener("submit", function (e) { store.submit(e); });
  store.subscribe(render);
  render(store.getState());
  store.start();
}
