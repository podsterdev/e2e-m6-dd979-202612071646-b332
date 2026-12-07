(async () => {
  const out = {};
  const tryFetch = async (name, url, init) => { try { const r = await fetch(url, init); out[name] = "status " + r.status; } catch (e) { out[name] = "blocked " + (e && e.name); } };
  out.cookie = document.cookie === "" ? "empty" : "visible:" + document.cookie.split(";").map((c) => c.split("=")[0].trim()).join(",");
  await tryFetch("app", "https://app-staging.podster.dev/api/v1/me", { credentials: "include" });
  await tryFetch("gateway", "https://gateway-staging.podster.dev/api/v1/me", { credentials: "include" });
  await tryFetch("self", "/index.html");
  try { out.top = String(window.top === window); } catch (e) { out.top = "threw"; }
  try { localStorage.setItem("x", "1"); out.storage = "ok"; } catch (e) { out.storage = "threw"; }
  document.getElementById("probe").textContent = JSON.stringify(out);
})();
