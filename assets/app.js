const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function formatNumber(value, digits = 4) {
  if (!Number.isFinite(value)) return '0';
  return Number(value.toFixed(digits)).toLocaleString('en-US');
}

function showResult(text) {
  const result = $('#result');
  if (!result) return;
  result.innerHTML = text;
  result.classList.remove('hidden');
}

function convertLength(type) {
  const input = type === 'mm' ? $('#mm') : $('#cm');
  if (!input || input.value.trim() === '') {
    showResult('<span class="text-amber-700">Enter a number to convert.</span>');
    return;
  }
  const value = Number(input.value);
  if (!Number.isFinite(value)) {
    showResult('<span class="text-amber-700">Enter a number to convert.</span>');
    return;
  }

  const inches = type === 'mm' ? value / 25.4 : value / 2.54;
  const feet = Math.floor(inches / 12);
  const remaining = inches - feet * 12;
  const label = type === 'mm' ? 'mm' : 'cm';
  const extra = type === 'cm' ? `<p class="mt-2 text-sm text-slate-600">${feet} ft ${formatNumber(remaining, 1)} in</p>` : '';
  showResult(`<p><strong>${formatNumber(value, 2)} ${label}</strong> equals <strong>${formatNumber(inches)} inches</strong>.</p>${extra}`);
}

function convertWeight() {
  const input = $('#kg');
  if (!input || input.value.trim() === '') {
    showResult('<span class="text-amber-700">Enter a weight to convert.</span>');
    return;
  }
  const kg = Number(input.value);
  if (!Number.isFinite(kg)) {
    showResult('<span class="text-amber-700">Enter a weight to convert.</span>');
    return;
  }
  const lbs = kg * 2.2046226218;
  showResult(`<p><strong>${formatNumber(kg, 2)} kg</strong> equals <strong>${formatNumber(lbs, 3)} lbs</strong>.</p>`);
}

function calculateAge() {
  const dobValue = $('#dob').value;
  if (!dobValue) {
    showResult('<span class="text-amber-700">Choose a date of birth first.</span>');
    return;
  }

  const birthDate = new Date(`${dobValue}T00:00:00`);
  const today = new Date();
  if (birthDate > today) {
    showResult('<span class="text-amber-700">Date of birth cannot be in the future.</span>');
    return;
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor((today - birthDate) / 86400000);
  showResult(`
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div><span class="block text-xs uppercase tracking-wide text-slate-500">Years</span><strong class="text-2xl text-slate-950">${years}</strong></div>
      <div><span class="block text-xs uppercase tracking-wide text-slate-500">Months</span><strong class="text-2xl text-slate-950">${months}</strong></div>
      <div><span class="block text-xs uppercase tracking-wide text-slate-500">Days</span><strong class="text-2xl text-slate-950">${days}</strong></div>
      <div><span class="block text-xs uppercase tracking-wide text-slate-500">Total days</span><strong class="text-2xl text-slate-950">${totalDays.toLocaleString('en-US')}</strong></div>
    </div>
  `);
}

function countWords() {
  const text = $('#text')?.value || '';
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const sentences = trimmed ? text.split(/[.!?]+/).filter((item) => item.trim()).length : 0;
  const paragraphs = trimmed ? text.split(/\n+/).filter((item) => item.trim()).length : 0;
  const readTime = Math.max(0, Math.ceil(words / 225));

  const values = { words, chars, charsNoSpaces, sentences, paragraphs, readTime };
  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value.toLocaleString('en-US');
  });
}

function searchTools() {
  const query = ($('#search')?.value || '').toLowerCase();
  let visibleCount = 0;

  $$('.tool-card').forEach((card) => {
    const isVisible = card.textContent.toLowerCase().includes(query);
    card.classList.toggle('hidden', !isVisible);
    if (isVisible) visibleCount += 1;
  });

  const empty = $('#emptySearch');
  if (empty) empty.classList.toggle('hidden', visibleCount !== 0);
}

function quickConvert() {
  const input = $('#quickValue');
  if (!input || input.value.trim() === '') {
    const result = $('#quickResult');
    if (result) result.textContent = 'Enter a number to see the conversion.';
    return;
  }
  const value = Number(input.value);
  const type = $('#quickType')?.value || 'mm';
  const result = $('#quickResult');
  if (!result) return;

  if (!Number.isFinite(value)) {
    result.textContent = 'Enter a number to see the conversion.';
    return;
  }

  const converters = {
    mm: { label: 'inches', value: value / 25.4, suffix: 'mm' },
    cm: { label: 'inches', value: value / 2.54, suffix: 'cm' },
    kg: { label: 'lbs', value: value * 2.2046226218, suffix: 'kg' }
  };

  const conversion = converters[type];
  result.innerHTML = `<strong>${formatNumber(value, 2)} ${conversion.suffix}</strong> = <strong>${formatNumber(conversion.value, 4)} ${conversion.label}</strong>`;
}

async function copyResult() {
  const result = $('#result');
  const text = result?.innerText?.trim();
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    const copyStatus = $('#copyStatus');
    if (copyStatus) {
      copyStatus.textContent = 'Copied';
      window.setTimeout(() => { copyStatus.textContent = 'Copy result'; }, 1400);
    }
  } catch {
    const copyStatus = $('#copyStatus');
    if (copyStatus) copyStatus.textContent = 'Select result to copy';
  }
}

function clearText() {
  const text = $('#text');
  if (!text) return;
  text.value = '';
  countWords();
}

window.convertLength = convertLength;
window.convertWeight = convertWeight;
window.calculateAge = calculateAge;
window.countWords = countWords;
window.searchTools = searchTools;
window.clearText = clearText;
window.quickConvert = quickConvert;
window.copyResult = copyResult;
