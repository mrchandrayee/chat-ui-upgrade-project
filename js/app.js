const $ = selector => document.querySelector(selector);

function addBasicMessage(text) {
  const row = document.createElement("div");
  row.className = "bubble outgoing";
  row.append(document.createTextNode(text));
  const time = document.createElement("time");
  time.textContent = new Date().toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
  row.append(time);
  $("#basic-messages").append(row);
  $("#basic-messages").scrollTop = $("#basic-messages").scrollHeight;
}

function addPremiumMessage(text) {
  const row = document.createElement("div");
  row.className = "message-row sent";
  const wrap = document.createElement("div");
  wrap.className = "bubble-wrap";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  const time = document.createElement("time");
  time.append(document.createTextNode(new Date().toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"}) + " "));
  const checks = document.createElement("i");
  checks.className = "fa-solid fa-check-double";
  time.append(checks);
  wrap.append(bubble,time);
  row.append(wrap);
  $("#premium-messages").append(row);
  $("#premium-messages").scrollTop = $("#premium-messages").scrollHeight;
}

$("#basic-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#basic-input");
  const text = input.value.trim();
  if (!text) return;
  addBasicMessage(text);
  input.value = "";
  input.focus();
});

$("#premium-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#premium-input");
  const text = input.value.trim();
  if (!text) return;
  addPremiumMessage(text);
  input.value = "";
  input.focus();
  $("#composer-note").textContent = "Message sent";
  window.setTimeout(() => { $("#composer-note").textContent = ""; }, 1600);
});

$("#emoji-btn").addEventListener("click", () => {
  const input = $("#premium-input");
  input.value += "😊";
  input.focus();
});

$("#attach-btn").addEventListener("click", () => $("#file-input").click());
$("#file-input").addEventListener("change", event => {
  const file = event.target.files[0];
  if (file) $("#composer-note").textContent = `Selected attachment: ${file.name}`;
});

// Keep the latest messages visible when the demo first loads.
["#basic-messages", "#premium-messages"].forEach(selector => {
  const panel = $(selector);
  panel.scrollTop = panel.scrollHeight;
});
