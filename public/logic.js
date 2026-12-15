function apiResult(params, collection) {
  const language = params.get('lang');
  const available = language === 'en' || language === 'ru'
    ? collection.filter(({ lang }) => lang === language)
    : collection;

  if (available.length === 0) {
    return [500, { error: 'No quotes available' }];
  }
  const { text, author, lang } = available[Math.floor(Math.random() * available.length)];
  return [200, { text, author, lang }];
}

if (typeof module !== 'undefined') {
  module.exports = { apiResult };
}
