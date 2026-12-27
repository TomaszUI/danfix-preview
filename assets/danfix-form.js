/* DANFIX – offentlig skjemaklient. Ingen passord eller API-nøkler lagres i nettleseren. */
(() => {
  "use strict";
  const BASE = "https://diiskstationtom.tailc58e5f.ts.net/danfix-api";
  const form = document.getElementById("repairForm");
  const status = document.getElementById("status");
  const button = form?.querySelector('button[type="submit"]');
  if (!form || !status || !button) return;
  let requestId = null;

  // Match an inquiry to the service page the visitor came from.
  // This only preselects an existing form option; it does not track visitors.
  const service = new URLSearchParams(window.location.search).get("service");
  const serviceTypes = {
    macbook: "PC / bærbar",
    laptop: "PC / bærbar",
    ps5: "Spillkonsoll",
    ps4: "Spillkonsoll",
    switch: "Spillkonsoll",
    kontroller: "Spillkonsoll",
    kretskort: "Annen elektronikk",
    drone: "Annen elektronikk"
  };
  const typeSelect = document.getElementById("type");
  if (typeSelect && Object.prototype.hasOwnProperty.call(serviceTypes, service)) {
    typeSelect.value = serviceTypes[service];
  }

  function message(text, success = false) {
    status.textContent = text;
    status.setAttribute("data-state", success ? "success" : "info");
  }

  // Tailscale devices may resolve a public Funnel name to a tailnet IP.
  // Modern Chromium then requires explicit Local Network Access permission.
  // Regular visitors use the public HTTPS route without any extra permission.
  async function apiFetch(url, options = {}) {
    try {
      return await fetch(url, { mode: "cors", ...options });
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      return fetch(url, { mode: "cors", ...options, targetAddressSpace: "local" });
    }
  }

  async function challengeSolution() {
    const response = await apiFetch(BASE + "/api/challenge", { cache: "no-store" });
    if (!response.ok) throw new Error("challenge_unavailable");
    const data = await response.json();
    if (!data.challenge || data.difficulty !== 4) throw new Error("challenge_invalid");
    const encoder = new TextEncoder();
    for (let i = 0; i < 1000000; i++) {
      const hash = new Uint8Array(await crypto.subtle.digest(
        "SHA-256", encoder.encode(data.challenge + ":" + i)
      ));
      if (hash[0] === 0 && hash[1] === 0) {
        return { token: data.challenge, answer: String(i) };
      }
      if (i % 2048 === 0) await new Promise(resolve => setTimeout(resolve, 0));
    }
    throw new Error("challenge_timeout");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity() || button.disabled) return;
    const photos = Array.from(document.getElementById("photos")?.files || []);
    if (photos.length > 3 || photos.some(file => file.size > 5 * 1024 * 1024 ||
      !["image/jpeg", "image/png", "image/webp"].includes(file.type))) {
      message("Velg maksimalt tre JPG-, PNG- eller WebP-bilder, høyst 5 MB per bilde.");
      return;
    }
    if (!document.getElementById("privacyConsent").checked) {
      message("Bekreft at du har lest personvernerklæringen.");
      return;
    }
    requestId ||= crypto.randomUUID();
    button.disabled = true;
    message("Sikrer og sender forespørselen …");
    try {
      const proof = await challengeSolution();
      const body = new FormData();
      for (const id of ["type", "model", "issue", "name", "email", "delivery"]) {
        body.append(id, document.getElementById(id).value.trim());
      }
      for (const file of photos) body.append("photos", file, file.name);
      body.append("request_id", requestId);
      body.append("website", document.getElementById("website")?.value || "");
      body.append("pow_token", proof.token);
      body.append("pow_answer", proof.answer);
      const response = await apiFetch(BASE + "/api/requests", {
        method: "POST", body
      });
      const result = await response.json();
      if (!response.ok || !result.ok || !result.ticket_id) {
        throw new Error(result.error || "request_failed");
      }
      message("Forespørselen er mottatt! Saksnummer: " + result.ticket_id +
        ". Du får en bekreftelse på e-post.", true);
      form.reset();
      requestId = null;
    } catch (error) {
      message("Kunne ikke registrere forespørselen nå. Prøv igjen, eller skriv til serwis@danfix.no.");
    } finally {
      button.disabled = false;
    }
  });
})();
