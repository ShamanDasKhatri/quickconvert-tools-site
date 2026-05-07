function qcFormat(value, digits = 4) {
  if (!Number.isFinite(value)) return "";
  return Number(value.toFixed(digits)).toLocaleString("en-US");
}

function qcConvert() {
  const input = document.getElementById("toolValue");
  const result = document.getElementById("toolResult");
  if (!input || !result || !window.qcTool) return;
  const value = Number(input.value);
  if (!Number.isFinite(value)) {
    result.textContent = "Enter a number to calculate.";
    return;
  }
  const output = window.qcTool.convert(value);
  result.innerHTML = `<strong>${qcFormat(value, 4)} ${window.qcTool.from}</strong> = <strong>${qcFormat(output, window.qcTool.digits || 4)} ${window.qcTool.to}</strong>`;
}

function qcPercent() {
  const a = Number(document.getElementById("percentA")?.value);
  const b = Number(document.getElementById("percentB")?.value);
  const mode = document.getElementById("percentMode")?.value;
  const result = document.getElementById("toolResult");
  if (!result || !Number.isFinite(a) || !Number.isFinite(b)) {
    if (result) result.textContent = "Enter both numbers to calculate.";
    return;
  }
  if (mode === "of") result.innerHTML = `<strong>${qcFormat(a)}% of ${qcFormat(b)}</strong> = <strong>${qcFormat((a / 100) * b)}</strong>`;
  if (mode === "is") result.innerHTML = `<strong>${qcFormat(a)} is ${qcFormat((a / b) * 100)}%</strong> of ${qcFormat(b)}`;
  if (mode === "change") result.innerHTML = `Change from <strong>${qcFormat(a)}</strong> to <strong>${qcFormat(b)}</strong> = <strong>${qcFormat(((b - a) / a) * 100)}%</strong>`;
}

function qcDiscount() {
  const price = Number(document.getElementById("price")?.value);
  const discount = Number(document.getElementById("discount")?.value);
  const result = document.getElementById("toolResult");
  if (!result || !Number.isFinite(price) || !Number.isFinite(discount)) {
    if (result) result.textContent = "Enter price and discount.";
    return;
  }
  const saved = price * discount / 100;
  result.innerHTML = `Sale price: <strong>$${qcFormat(price - saved, 2)}</strong>. You save <strong>$${qcFormat(saved, 2)}</strong>.`;
}

function qcUnitPrice() {
  const price = Number(document.getElementById("price")?.value);
  const qty = Number(document.getElementById("qty")?.value);
  const result = document.getElementById("toolResult");
  if (!result || !Number.isFinite(price) || !Number.isFinite(qty) || qty === 0) {
    if (result) result.textContent = "Enter price and quantity.";
    return;
  }
  result.innerHTML = `Unit price: <strong>$${qcFormat(price / qty, 4)}</strong> per unit.`;
}

function qcDaysBetween() {
  const start = new Date(`${document.getElementById("startDate")?.value}T00:00:00`);
  const end = new Date(`${document.getElementById("endDate")?.value}T00:00:00`);
  const result = document.getElementById("toolResult");
  if (!result || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    if (result) result.textContent = "Choose both dates.";
    return;
  }
  const days = Math.round((end - start) / 86400000);
  result.innerHTML = `Difference: <strong>${Math.abs(days).toLocaleString("en-US")} days</strong>.`;
}

function qcReadTime() {
  const text = document.getElementById("textInput")?.value || "";
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(words / 225));
  document.getElementById("toolResult").innerHTML = `<strong>${words.toLocaleString("en-US")} words</strong> takes about <strong>${minutes} minute${minutes === 1 ? "" : "s"}</strong> to read.`;
}

function qcCharacterCount() {
  const text = document.getElementById("textInput")?.value || "";
  document.getElementById("toolResult").innerHTML = `<strong>${text.length.toLocaleString("en-US")}</strong> characters, <strong>${text.replace(/\s/g, "").length.toLocaleString("en-US")}</strong> without spaces.`;
}

function qcCaseConvert(type) {
  const input = document.getElementById("textInput");
  const result = document.getElementById("toolResult");
  if (!input || !result) return;
  const text = input.value;
  const title = text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  const output = type === "upper" ? text.toUpperCase() : type === "lower" ? text.toLowerCase() : title;
  result.textContent = output || "Enter text to convert.";
}
