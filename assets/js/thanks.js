// Keevia thanks page. Reads the details Dodo Payments adds to the address after checkout
// (status, payment_id, email, license_key), shows them, then removes them from the address bar
// so the key doesn't stay in browser history or reach analytics. Nothing is sent anywhere.
// The details are kept in this tab only (sessionStorage), so a refresh still shows them.
(function () {
  var STORE = "keevia-thanks";
  var data = null;
  var params = new URLSearchParams(window.location.search);

  if (params.has("status") || params.has("license_key") || params.has("payment_id")) {
    data = {
      status: (params.get("status") || "").toLowerCase(),
      order: params.get("payment_id") || "",
      email: params.get("email") || "",
      key: (params.get("license_key") || "").split(",")[0].trim()
    };
    try { sessionStorage.setItem(STORE, JSON.stringify(data)); } catch (e) {}
    history.replaceState(null, "", window.location.pathname);
  } else {
    try { data = JSON.parse(sessionStorage.getItem(STORE) || "null"); } catch (e) { data = null; }
  }

  var state = "none";
  if (data) {
    if (data.status === "succeeded" || (!data.status && data.key)) state = "success";
    else if (data.status === "processing" || data.status === "requires_customer_action" || data.status === "requires_merchant_action") state = "processing";
    else if (data.status) state = "failed";
  }

  var validEmail = data && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? data.email : "";
  var validKey = data && /^[A-Za-z0-9_\-]{6,200}$/.test(data.key) ? data.key : "";
  var validOrder = data && /^[A-Za-z0-9_\-]{4,100}$/.test(data.order) ? data.order : "";

  document.querySelectorAll(".thanks-state").forEach(function (el) {
    el.hidden = el.getAttribute("data-state") !== state;
  });
  var panel = document.querySelector('.thanks-state[data-state="' + state + '"]');
  if (!panel) return;

  function fill(field, value) {
    panel.querySelectorAll('[data-field="' + field + '"]').forEach(function (el) { if (value) el.textContent = value; });
  }
  function show(name, on) {
    panel.querySelectorAll('[data-show="' + name + '"]').forEach(function (el) { el.hidden = !on; });
  }
  fill("email", validEmail); fill("order", validOrder); fill("key", validKey);
  show("email", !!validEmail); show("order", !!validOrder);
  show("key", !!validKey); show("nokey", !validKey);

  var copyBtn = panel.querySelector("[data-copy]");
  var copied = panel.querySelector(".key-copied");
  if (copyBtn && validKey) {
    copyBtn.addEventListener("click", function () {
      var done = function () { copyBtn.textContent = "Copied"; if (copied) copied.textContent = "Licence key copied."; setTimeout(function () { copyBtn.textContent = "Copy key"; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(validKey).then(done, function () { selectKey(); });
      } else { selectKey(); }
    });
  }
  function selectKey() {
    var el = panel.querySelector('[data-field="key"]');
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    if (copied) copied.textContent = "Press Command-C to copy the selected key.";
  }
})();
