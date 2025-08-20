// ---------- DOM ELEMENTS ----------
const toggleBtn = document.querySelector('.theme-toggle');
const promptForm = document.querySelector('.prompt-form');
const promptInput = document.querySelector('.prompt-input');
const promptBtn = document.querySelector('.prompt-btn');
const modelSelect = document.getElementById('model-select');
const countSelect = document.getElementById('count-select');
const ratioSelect = document.getElementById('ratio-select');
const galleryGrid = document.querySelector('.gallery-grid');

// ---------- THEME SETUP ----------
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.body.classList.add('dark');
}
toggleBtn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ---------- RANDOM PROMPT BUTTON ----------
const examplePrompts = [
  "Futuristic Mars city at sunset",
  "Steampunk elephant with gears",
  "Underwater coral palace",
  "Floating islands in mist"
];
promptBtn.addEventListener('click', e => {
  e.preventDefault();
  promptInput.value = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
});

// ---------- ENTER KEY SUBMIT ----------
promptInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    promptForm.requestSubmit();
  }
});

// ---------- FORM SUBMISSION & API CALL ----------
promptForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const prompt = promptInput.value.trim();
  const model = modelSelect.value;
  const count = parseInt(countSelect.value);
  const ratio = ratioSelect.value;

  if (!prompt || !model || !count || !ratio) {
    alert("Please complete all fields.");
    return;
  }

  galleryGrid.innerHTML = '';
  for (let i = 0; i < count; i++) {
    galleryGrid.appendChild(createLoadingCard());
  }

  try {
    const urls = await fetchGeneratedImages(prompt, model, count, ratio);
    galleryGrid.innerHTML = '';
    urls.forEach(url => galleryGrid.appendChild(createImageCard(url)));
  } catch (err) {
    galleryGrid.innerHTML = '';
    alert('Image generation failed. Please try again.');
  }
});

// ---------- PLACEHOLDER LOADING CARD ----------
function createLoadingCard() {
  const card = document.createElement('div');
  card.className = 'image-card loading';
  
  const status = document.createElement('div');
  status.className = 'status-container';
  
  const spinner = document.createElement('div');
  spinner.className = 'spinner';
  
  const text = document.createElement('p');
  text.className = 'status-text';
  text.textContent = 'Generating…';
  
  status.append(spinner, text);
  card.appendChild(status);
  return card;
}

// ---------- FINAL IMAGE CARD ----------
function createImageCard(url) {
  const card = document.createElement('div');
  card.className = 'image-card';
  
  const img = document.createElement('img');
  img.className = 'result-img';
  img.src = url;
  img.alt = 'AI-generated image';
  
  const overlay = document.createElement('div');
  overlay.className = 'image-overlay';
  
  const btn = document.createElement('button');
  btn.className = 'img-download-btn';
  btn.innerHTML = '<i class="fa-solid fa-download"></i>';
  btn.onclick = () => downloadImage(url);
  
  overlay.append(btn);
  card.append(img, overlay);
  return card;
}

// ---------- DOWNLOAD UTILITY ----------
function downloadImage(url) {
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ai-image.png';
  a.click();
}

// ---------- MOCKED IMAGE GENERATION FOR DEMO ----------
async function fetchGeneratedImages(prompt, model, count, ratio) {
  // Replace with actual API call
  await new Promise(r => setTimeout(r, 2000));
  const size = ratio === '16/9' ? '320x180' : ratio === '9/16' ? '180x320' : '400x400';
  return Array(count).fill().map((_, i) =>
    `https://via.placeholder.com/${size}?text=${encodeURIComponent(prompt)}+${i+1}`
  );
}
