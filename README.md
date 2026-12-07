# Личная страница «Дизайнер и визуализатор» — ЛР №6

Учебный проект по веб-технологиям. Лабораторная работа №6. Вариант 14. Автор: Ялпута Семён.

## О проекте

Node.js-приложение на Express, которое превращает статический сайт из предыдущих лабораторных работ в полноценное веб-приложение с серверными маршрутами, JSON-API генератора цитат и поддержкой PWA (устанавливаемое приложение с офлайн-режимом через Service Worker).

## Структура проекта

- lab6/
- server.js
- package.json
- package-lock.json
- node_modules/
- README.md
- public/
- index.html
- about.html
- lab_6.css
- script.js
- pwa.js
- sw.js
- manifest.json
- icons/
- icon.svg
- photos/
- bg.jpg
- photo_web.jpg

## Что реализовано

## Что реализовано

- **Инициализация проекта:** `npm init -y`, установка пакета `express`.
- **Раздача статики:** `express.static` отдаёт HTML, CSS, JS и изображения из папки `public/`.
- **Маршрут `GET /`:** главная страница (`index.html`).
- **Маршрут `GET /about`:** страница «Обо мне» (`about.html`).
- **Маршрут `GET /api/status`:** JSON-ответ `{ status, quotesCount, uptime }`.
- **Маршрут `GET /api/quote`:** генератор случайной цитаты. Массив из 9 цитат с полями `text`, `author`, `lang`. Query-параметр `?lang=en` фильтрует только английские цитаты, `?lang=ru` — только русские, без параметра — случайная из всех. Ответ: `{ text, author, lang }`. Если после фильтрации пул пуст — возвращается `500` с телом `{ error: "No quotes available" }`.
- **Манифест PWA (`manifest.json`):** название, короткое имя, описание, `start_url`, `display: standalone`, цвета темы и фона, иконка SVG.
- **Service Worker (`sw.js`):** при установке кэширует статику (HTML, CSS, JS, манифест, иконку, фото), при активации удаляет устаревшие кэши, при запросах отдаёт ответ из кэша или сохраняет новый из сети. API-запросы не кэшируются. При недоступности сети — fallback на `index.html`.
- **Регистрация Service Worker:** в `pwa.js` через `navigator.serviceWorker.register('/sw.js')`.
