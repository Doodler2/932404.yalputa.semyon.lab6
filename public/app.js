const controls = document.querySelector('#controls');
const language = document.querySelector('#language');
const button = controls.querySelector('button');
const quote = document.querySelector('#quote');
const author = document.querySelector('#author');

async function loadQuote() {
  const query = language.value ? `?${new URLSearchParams({ lang: language.value })}` : '';
  const url = `/api/quote${query}`;
  button.disabled = true;
  language.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    quote.lang = data.lang;
    quote.textContent = data.text;
    author.lang = data.lang;
    author.textContent = data.author;
    author.hidden = false;
  } catch {
    quote.lang = 'ru';
    quote.textContent = 'Не удалось загрузить цитату. Попробуйте ещё раз.';
    author.hidden = true;
  } finally {
    button.disabled = false;
    language.disabled = false;
  }
}

controls.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!button.disabled) {
    loadQuote();
  }
});

language.addEventListener('change', loadQuote);
loadQuote();
