if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js?app=quote-generator', { updateViaCache: 'none' }).catch((error) => {
    console.error('Не удалось включить офлайн-режим.', error);
  });
}
