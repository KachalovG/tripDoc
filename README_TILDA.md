# TRIPDOC: загрузка в Tilda и интеграции

## Что заливать

Готовая сборка лежит в папке `dist` после финальной команды сборки. В ней будут:

- `index.html`, `quizzes.html`, `trips.html`, `404.html`
- `styles.css`, `script.js`
- папка `assets` со шрифтами, картинками и иконками

## Как перенести в Tilda

1. Загрузить папку `assets` в файловое хранилище Tilda или в свой CDN/хостинг.
2. В HTML заменить относительные пути `./assets/...` на публичные ссылки из Tilda/CDN.
3. CSS из `styles.css` можно вставить в блок `T123 / HTML-код` внутри тега `<style>...</style>` или подключить как внешний файл, если используется внешний хостинг.
4. HTML из нужной страницы вставить в HTML-блок Tilda. Для многостраничного сайта удобнее создать отдельные страницы Tilda под `index`, `quizzes`, `trips`.
5. JS из `script.js` вставить перед закрывающим `</body>` в `<script>...</script>` или подключить внешним файлом.
6. После публикации заменить canonical/OG-ссылки на реальные URL домена.

## OneTwoTrip

Сейчас внешних запросов нет. Для будущей интеграции подготовлены безопасные точки:

- `data-provider="onetwotrip"` и `data-integration="travel-search"` на блоке поиска поездки.
- `data-ott-widget="travel-search"` на контейнере виджета.
- `data-ott-search` на форме поиска.
- При submit формы диспатчится событие `tripdoc:travel-search` с `detail` из полей формы.

Будущий адаптер OneTwoTrip можно подключить отдельным JS-файлом, слушая событие:

```js
document.addEventListener("tripdoc:travel-search", (event) => {
  console.log(event.detail);
});
```
